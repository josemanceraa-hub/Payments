const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const transporter = require('../mailer');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Configuración de multer para guardar archivos por usuario
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const userDir = path.join(__dirname, '../../uploads');
    if (!fs.existsSync(userDir)) {
      fs.mkdirSync(userDir, { recursive: true });
    }
    cb(null, userDir);
  },
  filename: function (req, file, cb) {
    const email = req.query.email;
    const ext = path.extname(file.originalname);
    const base = path.basename(file.originalname, ext);
    cb(null, `${email}-${base}${ext}`);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 1 * 1024 * 1024 }, // 1MB
  fileFilter: (req, file, cb) => {
    // Opcional: limitar tipos de archivo
    cb(null, true);
  }
});

// Registro de usuario
router.post('/register', async (req, res) => {
  try {
    const { nombre, email, password, empresa } = req.body;
    // Validar campos
    if (!nombre || !email || !password || !empresa) {
      return res.status(400).json({ msg: 'Todos los campos son obligatorios' });
    }
    // Verificar si el usuario ya existe
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ msg: 'El correo ya está registrado' });
    }
    // Encriptar contraseña
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    // Generar OTP de 6 dígitos
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = Date.now() + 60 * 1000; // 60 segundos
    // Crear usuario con OTP
    const newUser = new User({ nombre, email, password: hashedPassword, empresa, otp, otpExpires, isVerified: false });
    await newUser.save();
    // Mostrar OTP en consola para pruebas
    console.log(`OTP generado para ${email}: ${otp}`);
    // Enviar correo con OTP
    const mailOptions = {
      from: 'josemanceraa@gmail.com',
      to: email,
      subject: 'Tu código de acceso',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 420px; margin: auto; border-radius: 18px; background: #fcfcfd; padding: 40px 24px 32px 24px; text-align: center; border: 1px solid #ececec;">
          <img src="https://uploads-ssl.webflow.com/5f4e2b2e6b7a2e2b7c8b4567/5f4e2b2e6b7a2e2b7c8b4568_logo-finkargo.svg" alt="finkargo" style="height: 38px; margin-bottom: 32px;"/>
          <div style="font-size: 1.25rem; color: #43467c; margin-bottom: 18px;">Tu código de acceso</div>
          <div style="font-size: 2.8rem; font-weight: 700; color: #43467c; letter-spacing: 4px; margin-bottom: 28px;">${otp}</div>
          <div style="font-size: 1.1rem; color: #5b5b7a;">No compartas este código con nadie. Si desconoces el origen de este mensaje, ignóralo.</div>
        </div>
      `
    };
    await transporter.sendMail(mailOptions);
    res.status(201).json({ msg: 'Usuario registrado correctamente. Se envió un código de verificación al correo.', email });
  } catch (err) {
    res.status(500).json({ msg: 'Error en el servidor', error: err.message });
  }
});

// Login de usuario
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    // Validar campos
    if (!email || !password) {
      return res.status(400).json({ msg: 'Todos los campos son obligatorios' });
    }
    // Buscar usuario
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: 'Usuario o contraseña incorrectos' });
    }
    // Verificar contraseña
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Usuario o contraseña incorrectos' });
    }
    res.json({ msg: 'Login exitoso', user: { nombre: user.nombre, email: user.email, empresa: user.empresa } });
  } catch (err) {
    res.status(500).json({ msg: 'Error en el servidor', error: err.message });
  }
});

// Verificar OTP
router.post('/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: 'Usuario no encontrado' });
    }
    if (user.isVerified) {
      return res.status(400).json({ msg: 'El usuario ya está verificado' });
    }
    // Mostrar valores y tipos para depuración
    console.log(`OTP en base de datos: '${user.otp}' | OTP recibido: '${otp}'`);
    console.log('typeof user.otp:', typeof user.otp, '| typeof otp:', typeof otp);
    const dbOtp = String(user.otp).trim();
    const reqOtp = String(otp).trim();
    console.log('Comparación:', dbOtp === reqOtp, '| dbOtp:', dbOtp, '| reqOtp:', reqOtp);
    if (!user.otp || !user.otpExpires || dbOtp !== reqOtp) {
      return res.status(400).json({ msg: 'Código incorrecto' });
    }
    if (Date.now() > user.otpExpires) {
      return res.status(400).json({ msg: 'El código ha expirado' });
    }
    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();
    res.json({ msg: 'Cuenta verificada exitosamente' });
  } catch (err) {
    res.status(500).json({ msg: 'Error en el servidor', error: err.message });
  }
});

// Reenviar OTP
router.post('/resend-otp', async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: 'Usuario no encontrado' });
    }
    if (user.isVerified) {
      return res.status(400).json({ msg: 'El usuario ya está verificado' });
    }
    // Generar nuevo OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = Date.now() + 60 * 1000; // 60 segundos
    user.otp = otp;
    user.otpExpires = otpExpires;
    await user.save();
    // Mostrar OTP en consola para pruebas
    console.log(`OTP reenviado para ${email}: ${otp}`);
    // Enviar correo con nuevo OTP
    const mailOptions = {
      from: 'josemanceraa@gmail.com',
      to: email,
      subject: 'Tu código de acceso',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 420px; margin: auto; border-radius: 18px; background: #fcfcfd; padding: 40px 24px 32px 24px; text-align: center; border: 1px solid #ececec;">
          <img src="https://uploads-ssl.webflow.com/5f4e2b2e6b7a2e2b7c8b4567/5f4e2b2e6b7a2e2b7c8b4568_logo-finkargo.svg" alt="finkargo" style="height: 38px; margin-bottom: 32px;"/>
          <div style="font-size: 1.25rem; color: #43467c; margin-bottom: 18px;">Tu código de acceso</div>
          <div style="font-size: 2.8rem; font-weight: 700; color: #43467c; letter-spacing: 4px; margin-bottom: 28px;">${otp}</div>
          <div style="font-size: 1.1rem; color: #5b5b7a;">No compartas este código con nadie. Si desconoces el origen de este mensaje, ignóralo.</div>
        </div>
      `
    };
    await transporter.sendMail(mailOptions);
    res.json({ msg: 'Nuevo código enviado al correo.' });
  } catch (err) {
    res.status(500).json({ msg: 'Error en el servidor', error: err.message });
  }
});

// Ruta para subir documentos
router.post('/upload-document', upload.single('document'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ msg: 'No se subió ningún archivo' });
    }
    // Verifica si ya subió todos los documentos requeridos
    const email = req.query.email;
    const requiredFields = [
      'businessLicense',
      'bankAccount',
      'invoice',
      'quality',
      'transport'
    ];
    const userDir = path.join(__dirname, '../../uploads');
    let uploadedDocs = [];
    if (fs.existsSync(userDir)) {
      uploadedDocs = fs.readdirSync(userDir).filter(f => f.startsWith(email + '-'));
    }
    const allUploaded = requiredFields.every(field => uploadedDocs.some(f => f.startsWith(`${email}-${field}-`)));
    let justVerified = false;
    if (allUploaded) {
      // Marca como verificado y envía correo
      const user = await User.findOneAndUpdate({ email }, { isVerified: true }, { new: true });
      if (user) {
        justVerified = true;
        // Enviar correo de notificación
        const mailOptions = {
          from: 'josemanceraa@gmail.com',
          to: email,
          subject: '¡Tus documentos han sido validados! Ya puedes recibir tu pago',
          html: `
            <div style="max-width: 480px; margin: auto; background: #fff; border-radius: 18px; box-shadow: 0 2px 12px #e0e7ff; padding: 32px; font-family: Arial, sans-serif;">
              <div style="text-align: center;">
                <img src="https://yourcompany.com/logo.png" alt="Logo" style="height: 40px; margin-bottom: 24px;">
                <div style="font-size: 2.2rem; color: #10b981; margin-bottom: 12px;">✔️</div>
                <h2 style="color: #23235f;">¡Tus documentos han sido validados!</h2>
                <p style="color: #5b5b7a; font-size: 1.1rem; margin: 18px 0 0 0;">
                  Tu empresa ha sido verificada exitosamente.<br>
                  Ya puedes recibir tu pago desde la plataforma.<br>
                  Haz clic en el botón para ingresar y continuar con el proceso.
                </p>
                <a href="https://tusitio.com/login" style="display: inline-block; margin-top: 28px; background: #10b981; color: #fff; padding: 14px 32px; border-radius: 32px; font-size: 1.1rem; text-decoration: none; font-weight: bold;">
                  Recibir pago
                </a>
              </div>
              <div style="margin-top: 32px; color: #b3b3c6; font-size: 0.95rem; text-align: center;">
                Si tienes dudas, contáctanos a soporte@tusitio.com
              </div>
            </div>
          `
        };
        await transporter.sendMail(mailOptions);
      }
    }
    res.json({ msg: 'Archivo subido correctamente', filename: req.file.filename, justVerified });
  } catch (err) {
    res.status(500).json({ msg: 'Error al subir el archivo', error: err.message });
  }
});

// Ruta para listar documentos de un usuario
router.get('/list-documents', async (req, res) => {
  try {
    const email = req.query.email;
    if (!email) {
      return res.status(400).json({ msg: 'Email requerido' });
    }
    const userDir = path.join(__dirname, '../../uploads');
    if (!fs.existsSync(userDir)) {
      return res.json({ documents: [] });
    }
    // Filtra solo los archivos que empiezan con el email
    const files = fs.readdirSync(userDir).filter(f => f.startsWith(email + '-'));
    res.json({ documents: files });
  } catch (err) {
    res.status(500).json({ msg: 'Error al listar documentos', error: err.message });
  }
});

// Ruta para eliminar un documento de un usuario
router.delete('/delete-document', async (req, res) => {
  try {
    const { email, filename } = req.body;
    if (!email || !filename) {
      return res.status(400).json({ msg: 'Email y filename requeridos' });
    }
    const filePath = path.join(__dirname, '../../uploads', filename);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ msg: 'Archivo no encontrado' });
    }
    fs.unlinkSync(filePath);
    res.json({ msg: 'Archivo eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ msg: 'Error al eliminar el archivo', error: err.message });
  }
});

// Ruta para validar documentos requeridos (ahora con los 5 documentos originales)
router.get('/validate-documents', async (req, res) => {
  try {
    const email = req.query.email;
    if (!email) {
      return res.status(400).json({ msg: 'Email requerido' });
    }
    // Claves de los campos requeridos (5 documentos originales)
    const requiredFields = [
      'businessLicense',
      'bankAccount',
      'invoice',
      'quality',
      'transport'
    ];
    const userDir = path.join(__dirname, '../../uploads');
    let uploadedDocs = [];
    if (fs.existsSync(userDir)) {
      uploadedDocs = fs.readdirSync(userDir).filter(f => f.startsWith(email + '-'));
    }
    // Para cada campo requerido, verifica si hay al menos un archivo que empiece con email-clave-
    const docsStatus = requiredFields.map(field => ({
      key: field,
      uploaded: uploadedDocs.some(f => f.startsWith(`${email}-${field}-`))
    }));
    const allUploaded = docsStatus.every(d => d.uploaded);
    res.json({
      docsStatus,
      allUploaded,
      status: allUploaded ? 'validando' : 'pendiente'
    });
  } catch (err) {
    res.status(500).json({ msg: 'Error al validar documentos', error: err.message });
  }
});

// Ruta para marcar usuario como verificado y enviar correo
router.patch('/verify-user', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ msg: 'Email requerido' });
    const user = await User.findOneAndUpdate({ email }, { isVerified: true }, { new: true });
    if (!user) return res.status(404).json({ msg: 'Usuario no encontrado' });

    // Enviar correo de notificación
    const mailOptions = {
      from: 'josemanceraa@gmail.com',
      to: email,
      subject: '¡Tus documentos han sido validados! Ya puedes recibir tu pago',
      html: `
        <div style="max-width: 480px; margin: auto; background: #fff; border-radius: 18px; box-shadow: 0 2px 12px #e0e7ff; padding: 32px; font-family: Arial, sans-serif;">
          <div style="text-align: center;">
            <img src="https://yourcompany.com/logo.png" alt="Logo" style="height: 40px; margin-bottom: 24px;">
            <div style="font-size: 2.2rem; color: #10b981; margin-bottom: 12px;">✔️</div>
            <h2 style="color: #23235f;">¡Tus documentos han sido validados!</h2>
            <p style="color: #5b5b7a; font-size: 1.1rem; margin: 18px 0 0 0;">
              Tu empresa ha sido verificada exitosamente.<br>
              Ya puedes recibir tu pago desde la plataforma.<br>
              Haz clic en el botón para ingresar y continuar con el proceso.
            </p>
            <a href="https://tusitio.com/login" style="display: inline-block; margin-top: 28px; background: #10b981; color: #fff; padding: 14px 32px; border-radius: 32px; font-size: 1.1rem; text-decoration: none; font-weight: bold;">
              Recibir pago
            </a>
          </div>
          <div style="margin-top: 32px; color: #b3b3c6; font-size: 0.95rem; text-align: center;">
            Si tienes dudas, contáctanos a soporte@tusitio.com
          </div>
        </div>
      `
    };
    await transporter.sendMail(mailOptions);
    res.json({ msg: 'Usuario verificado y correo enviado' });
  } catch (err) {
    res.status(500).json({ msg: 'Error al verificar usuario', error: err.message });
  }
});

module.exports = router; 