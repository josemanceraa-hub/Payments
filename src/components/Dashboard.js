import React, { useState, useRef, useEffect } from 'react';
import './Dashboard.css';
import { useNavigate } from 'react-router-dom';

const translations = {
  en: {
    welcome: 'Welcome Sumicol S.A',
    platformDesc: 'The platform that connects your export business with the world',
    platformSubdesc: 'Receive secure payments in USD or local currency, validate your company easily and connect to a global network that drives your exports.',
    newPayments: 'You have new payments available for your company.',
    paymentDesc: 'You have a payment of $358,250 USD pending, complete your company documents to receive this payment',
    waitingVerification: 'Waiting for verification',
    stepRegister: 'Register',
    stepDocuments: 'Documents',
    stepReceive: 'Receive payment',
    documentsDesc: 'To protect your payment and comply with international regulations, we need to verify your company by attaching the following documents.',
    businessLicense: 'Business License',
    bankAccount: 'Bank Account Verification',
    invoice: 'Invoice & Packing List',
    quality: 'Quality Certificate',
    transport: 'Transport Documents (BL)',
    changeDoc: 'Change document',
    uploadDoc: 'Upload document',
    paymentRelease: 'Your payment will be released immediately after verification.',
    sendVerification: 'Send for verification',
    fastPayments: 'Fast payments in USD or your local currency',
    fastPaymentsDesc: 'Receive payments with the speed and currency that optimize your cash flow and operation.',
    rates: 'Competitive and transparent exchange rates',
    ratesDesc: 'Better than your traditional bank, rates updated every minute.',
    directAccount: 'Direct to your account, no intermediaries',
    directAccountDesc: 'Just connect your bank account and receive international payments instantly.',
    analyze: 'Analyze',
    analyzeDesc: 'Do you want to export with real data?',
    analyzeSubdesc: 'Our reports show you what is exported, how and with whom. Explore the demos and take your business further.',
    generalReport: 'General export report',
    demo: 'View demo',
    annualSub: 'Annual subscription.',
    onlineUpdate: 'Online with monthly update.',
    uniqueReport: 'Unique export report',
    byIndustry: 'By industry',
    downloadDemo: 'Download demo',
    personalized: 'Personalized report.',
    period: 'Custom time period.',
    excel: 'Unique report in excel.',
    faq: 'Frequently asked questions',
    faq1: 'Is the exchange rate fixed?',
    faq1a: 'No, the exchange rate is dynamic and constantly updated to offer you the best available option.',
    faq2: 'Can I check the exchange rate before accepting the payment?',
    faq2a: 'Yes, you can check the exchange rate in real time before accepting any payment.',
    faq3: 'What do I need to receive my payment?',
    faq3a: 'You just need to have your company verified and a registered bank account.',
    faq4: 'What do I need to receive my payment?',
    faq4a: 'You must complete document verification and have a valid bank account.'
  },
  zh: {
    welcome: '欢迎 Sumicol S.A',
    platformDesc: '连接您的出口业务与世界的平台',
    platformSubdesc: '以美元或本地货币安全收款，轻松验证您的公司并接入推动出口的全球网络。',
    newPayments: '您的公司有新的付款可用。',
    paymentDesc: '您有一笔 $358,250 美元的付款待验证，请完善公司文件以接收此付款',
    waitingVerification: '等待验证',
    stepRegister: '注册',
    stepDocuments: '文件',
    stepReceive: '收款',
    documentsDesc: '为保护您的付款并遵守国际法规，我们需要您上传以下文件以验证您的公司。',
    businessLicense: '营业执照',
    bankAccount: '银行账户验证',
    invoice: '发票和装箱单',
    quality: '质量证书',
    transport: '运输文件 (提单)',
    changeDoc: '更换文件',
    uploadDoc: '上传文件',
    paymentRelease: '验证后您的付款将立即释放。',
    sendVerification: '提交验证',
    fastPayments: '快速收款（美元或本地货币）',
    fastPaymentsDesc: '以优化现金流和运营的速度和货币收款。',
    rates: '有竞争力且透明的汇率',
    ratesDesc: '比传统银行更优，汇率每分钟更新。',
    directAccount: '直接到账，无中介',
    directAccountDesc: '只需连接银行账户，即可即时收款。',
    analyze: '分析',
    analyzeDesc: '想用真实数据出口吗？',
    analyzeSubdesc: '我们的报告展示出口内容、方式和对象。探索演示，助力您的业务更进一步。',
    generalReport: '出口总报告',
    demo: '查看演示',
    annualSub: '年度订阅。',
    onlineUpdate: '每月在线更新。',
    uniqueReport: '独家出口报告',
    byIndustry: '按行业',
    downloadDemo: '下载演示',
    personalized: '个性化报告。',
    period: '自定义时间段。',
    excel: '独家Excel报告。',
    faq: '常见问题',
    faq1: '汇率是固定的吗？',
    faq1a: '不是，汇率是动态的，并不断更新以为您提供最佳选择。',
    faq2: '我可以在接受付款前查看汇率吗？',
    faq2a: '可以，您可以在接受任何付款前实时查看汇率。',
    faq3: '我需要什么才能收款？',
    faq3a: '您只需完成公司验证并注册银行账户。',
    faq4: '我需要什么才能收款？',
    faq4a: '您需完成文件验证并拥有有效银行账户。'
  }
};

const faqs = [
  { key: 'faq1', answerKey: 'faq1a' },
  { key: 'faq2', answerKey: 'faq2a' },
  { key: 'faq3', answerKey: 'faq3a' },
  { key: 'faq4', answerKey: 'faq4a' }
];

// SVG iconos
const DocumentIcon = () => (
  <svg width="32" height="32" fill="none" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#F7F8FA"/><path d="M11.5 10.5h7M11.5 14.5h7M11.5 18.5h4" stroke="#23235F" strokeWidth="1.5" strokeLinecap="round"/><rect x="7.5" y="7.5" width="17" height="17" rx="3.5" stroke="#23235F" strokeWidth="1.5"/></svg>
);
const UploadIcon = () => (
  <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M12 16V8M12 8l-3 3m3-3l3 3" stroke="#23235F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M20 16.5V17a2 2 0 01-2 2H6a2 2 0 01-2-2v-.5" stroke="#23235F" strokeWidth="1.5" strokeLinecap="round"/></svg>
);

// Stepper mejorado
const Stepper = ({ currentStep, t, allUploaded, verificacionEnviada, validado }) => {
  const steps = [
    { label: t.stepRegister, icon: <span className="stepper-icon stepper-icon-done">✓</span>, state: currentStep > 0 ? 'done' : 'active' },
    { label: t.stepDocuments, icon: <span className={`stepper-icon ${allUploaded ? 'stepper-icon-done' : 'stepper-icon-warning'}`}>{allUploaded ? '✓' : '!'}</span>, state: allUploaded ? 'done' : currentStep === 1 ? 'active' : 'inactive' },
    { label: t.stepReceive, icon: <span className={`stepper-icon ${validado ? 'stepper-icon-done' : 'stepper-icon-warning'}`}>{validado ? '✓' : '!'}</span>, state: validado ? 'active' : 'inactive' }
  ];
  return (
    <div className="stepper-container">
      {steps.map((step, idx) => (
        <React.Fragment key={idx}>
          <div className={`stepper-step stepper-step-${step.state}`}>
            <div className={`stepper-circle stepper-circle-${step.state}`}>{step.icon}</div>
            <div className={`stepper-label stepper-label-${step.state}`}>{step.label}</div>
          </div>
          {idx < steps.length - 1 && <div className="stepper-line" />}
        </React.Fragment>
      ))}
    </div>
  );
};

const getInitials = (name = '') => {
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0][0]?.toUpperCase() || '';
  return (parts[0][0] + (parts[1]?.[0] || '')).toUpperCase();
};

// Restaurar los 5 documentos originales
const DOCUMENTS = [
  { key: 'businessLicense', label: 'Business License' },
  { key: 'bankAccount', label: 'Bank Account Verification' },
  { key: 'invoice', label: 'Invoice & Packing List' },
  { key: 'quality', label: 'Quality Certificate' },
  { key: 'transport', label: 'Transport Documents (BL)' },
];

const Dashboard = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [lang, setLang] = useState('en');
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Estado de documentos subidos
  const [docs, setDocs] = useState({});
  const [progress, setProgress] = useState({});
  const [error, setError] = useState('');
  const fileInputs = useRef({});
  const [verificacionEnviada, setVerificacionEnviada] = useState(false);

  // Estado de validación de documentos
  const [docsStatus, setDocsStatus] = useState([]);
  const [allUploaded, setAllUploaded] = useState(false);
  const [estado, setEstado] = useState('');

  // Estado de validación final (simulado con localStorage para demo)
  const [validado, setValidado] = useState(false);
  useEffect(() => {
    // Simula que el usuario fue validado después de recibir el correo
    const v = localStorage.getItem('validado');
    setValidado(v === 'true');
  }, []);

  // Traducciones
  const t = translations[lang];

  // Simulación: obtener usuario de localStorage
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const userName = user.nombre || user.name || 'Usuario';
  const initials = getInitials(userName);
  const email = user.email || user.correo || '';

  // Cargar documentos subidos al iniciar
  useEffect(() => {
    if (!email) return;
    fetch(`http://localhost:4000/api/users/list-documents?email=${encodeURIComponent(email)}`)
      .then(res => res.json())
      .then(data => {
        const docMap = {};
        (data.documents || []).forEach(filename => {
          const found = DOCUMENTS.find(d => filename.toLowerCase().startsWith(email.toLowerCase() + '-' + d.key.toLowerCase() + '-'));
          if (found) docMap[found.key] = filename;
        });
        setDocs(docMap);
      });
  }, [email]);

  // Consultar estado de documentos requeridos
  useEffect(() => {
    if (!email) return;
    fetch(`http://localhost:4000/api/users/validate-documents?email=${encodeURIComponent(email)}`)
      .then(res => res.json())
      .then(data => {
        setDocsStatus(data.docsStatus || []);
        setAllUploaded(data.allUploaded);
        setEstado(data.status === 'validando' ? 'Validando información...' : 'Faltan documentos por subir');
      });
  }, [email, docs]);

  // Subir documento
  const handleFileChange = (key, e) => {
    setError('');
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      setError('El archivo debe pesar menos de 1MB');
      return;
    }
    // Verificar si el archivo ya fue subido en otro campo
    const fileAlreadyUsed = Object.entries(docs).some(([k, v]) => v && v.split('-').slice(1).join('-') === file.name && k !== key);
    if (fileAlreadyUsed) {
      setError('Este documento ya fue subido en otro campo');
      return;
    }
    // Guardar el archivo con el formato clave-nombreOriginal
    const customFile = new File([file], `${key}-${file.name}`, { type: file.type });
    const formData = new FormData();
    formData.append('document', customFile);
    setProgress(p => ({ ...p, [key]: 0 }));
    fetch(`http://localhost:4000/api/users/upload-document?email=${encodeURIComponent(email)}`, {
      method: 'POST',
      body: formData,
      // Barra de progreso con XMLHttpRequest
      signal: (function () {
        const controller = new AbortController();
        const xhr = new XMLHttpRequest();
        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) {
            setProgress(pr => ({ ...pr, [key]: Math.round((event.loaded / event.total) * 100) }));
          }
        };
        xhr.onload = () => controller.abort();
        return controller.signal;
      })(),
    })
      .then(res => res.json())
      .then(data => {
        setDocs(d => ({ ...d, [key]: data.filename }));
        setProgress(p => ({ ...p, [key]: 100 }));
      })
      .catch(() => setError('Error al subir el archivo.'));
  };

  // Eliminar documento
  const handleDelete = (key) => {
    if (!docs[key]) return;
    fetch('http://localhost:4000/api/users/delete-document', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, filename: docs[key] })
    })
      .then(res => res.json())
      .then(() => {
        setDocs(d => { const copy = { ...d }; delete copy[key]; return copy; });
        setProgress(p => ({ ...p, [key]: 0 }));
      });
  };

  // Cerrar menú al hacer clic fuera
  React.useEffect(() => {
    const handleClick = (e) => {
      if (!e.target.closest('.dashboard-avatar-menu') && !e.target.closest('.dashboard-avatar-container')) {
        setAvatarMenuOpen(false);
      }
    };
    if (avatarMenuOpen) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [avatarMenuOpen]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleEnviarVerificacion = () => {
    setVerificacionEnviada(true);
  };

  // Simulación de paso actual: 0 = registro, 1 = documentos, 2 = recibir pago
  const currentStep = 1;

  return (
    <div className="dashboard-container">
      {/* Header fijo */}
      <header className="dashboard-fixed-header">
        <div className="dashboard-header-left">
          <span className="dashboard-logo">finkargo</span>
        </div>
        <div className="dashboard-header-right">
          <span className="dashboard-header-icon">🔔</span>
          <div className="dashboard-lang-select">
            <span className="dashboard-lang-label">{lang === 'en' ? 'English' : '中文'}</span>
            <select
              className="dashboard-lang-dropdown"
              value={lang}
              onChange={e => setLang(e.target.value)}
            >
              <option value="en">English</option>
              <option value="zh">中文</option>
            </select>
          </div>
          <div className="dashboard-avatar-container" style={{position:'relative'}}>
            <div className="dashboard-avatar" onClick={() => setAvatarMenuOpen(v => !v)}>
              {initials}
              <span className="dashboard-avatar-arrow" style={{marginLeft:8, fontSize:'1.1em'}}>{avatarMenuOpen ? '▲' : '▼'}</span>
            </div>
            {avatarMenuOpen && (
              <div className="dashboard-avatar-menu">
                <button className="dashboard-avatar-menu-item" onClick={() => {setAvatarMenuOpen(false); navigate('/profile')}}>Ver perfil</button>
                <button className="dashboard-avatar-menu-item" onClick={handleLogout}>Salir</button>
              </div>
            )}
          </div>
        </div>
      </header>
      <div style={{height: '64px'}} />
      {/* Header */}
      <header className="dashboard-header">
        <div className="dashboard-title-row">
          <h1 className="dashboard-title">{t.welcome} <span className="dashboard-verified-icon">●</span></h1>
        </div>
        <div className="dashboard-desc-main">{t.platformDesc}</div>
        <div className="dashboard-desc-sub">{t.platformSubdesc}</div>
      </header>
      {/* Alerta de pago disponible */}
      <section className="dashboard-alert-section">
        <div className="dashboard-alert">
          <div className="dashboard-alert-icon">⚠️</div>
          <div className="dashboard-alert-content">
            <div className="dashboard-alert-title">{t.newPayments}</div>
            <div className="dashboard-alert-desc">{t.paymentDesc}</div>
          </div>
          <div className="dashboard-alert-status">{t.waitingVerification}</div>
        </div>
      </section>
      {/* Documentos y Stepper en card separada */}
      <section className="dashboard-documents-section">
        <Stepper currentStep={currentStep} t={t} allUploaded={allUploaded} verificacionEnviada={verificacionEnviada} validado={validado} />
        <div className="dashboard-documents-header" />
        {!(verificacionEnviada && !validado) && !validado && (
          <p className="dashboard-documents-desc">Adjunta los documentos requeridos. El nombre del archivo no es importante, pero cada campo debe tener un archivo subido.</p>
        )}
        {verificacionEnviada && !validado ? (
          <div style={{textAlign:'center', marginTop:'48px'}}>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: '18px',
            }}>
              <div style={{
                background: '#E6F9F0',
                borderRadius: '50%',
                width: '110px',
                height: '110px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="30" cy="30" r="30" fill="#E6F9F0"/>
                  <path d="M18 32L27 41L43 25" stroke="#10b981" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <h2>¡Documentos enviados exitosamente!</h2>
            <p style={{marginTop:'18px'}}>Estamos verificando tu empresa. Este proceso toma aproximadamente 30 minutos. Te notificaremos por email.</p>
          </div>
        ) : validado ? (
          <div style={{textAlign:'center', marginTop:'48px'}}>
            <div style={{fontSize:'3.5rem', color:'#6366f1', marginBottom:'18px'}}>💸</div>
            <h2>¡Tu empresa ha sido verificada!</h2>
            <p style={{marginTop:'18px'}}>Ya puedes recibir tu pago. Haz clic en el botón para continuar.</p>
            <button className="dashboard-verify-btn" style={{background:'#6366f1', color:'#fff', marginTop:'24px'}}>Recibir pago</button>
          </div>
        ) : (
          <>
            <div className="dashboard-documents-grid">
              {DOCUMENTS.map(doc => (
                <div key={doc.key} className={`dashboard-doc-card${docs[doc.key] ? ' dashboard-doc-card-filled' : ''}`}>
                  <div className="dashboard-doc-card-header">
                    <DocumentIcon />
                    <div className="dashboard-doc-title">{doc.label}</div>
                    <div className={`doc-status ${docs[doc.key] ? 'subido' : 'pendiente'}`}>{docs[doc.key] ? 'Subido' : 'Pendiente'}</div>
                  </div>
                  {docs[doc.key] ? (
                    <>
                      <div className="dashboard-doc-file">{docs[doc.key].split('-').slice(2).join('-')}</div>
                      <button className="dashboard-doc-btn dashboard-doc-btn-filled" onClick={() => fileInputs.current[doc.key].click()}>
                        Cambiar documento
                      </button>
                      <button className="dashboard-doc-btn dashboard-doc-btn-delete" onClick={() => handleDelete(doc.key)}>
                        Eliminar
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="dashboard-doc-card-spacer" />
                      <button className="dashboard-doc-btn dashboard-doc-btn-upload" onClick={() => fileInputs.current[doc.key].click()}>
                        Subir documento <span className="dashboard-doc-btn-icon"><UploadIcon /></span>
                      </button>
                    </>
                  )}
                  <input
                    type="file"
                    style={{ display: 'none' }}
                    ref={el => (fileInputs.current[doc.key] = el)}
                    onChange={e => handleFileChange(doc.key, e)}
                    accept="application/pdf,image/*"
                  />
                  {progress[doc.key] > 0 && progress[doc.key] < 100 && (
                    <div className="dashboard-progress-bar-container">
                      <div className="dashboard-progress-bar" style={{ width: `${progress[doc.key]}%` }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
            {/* Estado de validación y lista de documentos requeridos */}
            <div style={{marginTop: '18px', marginBottom: '8px'}}>
              <strong>Estado:</strong> {estado}
              <ul style={{marginTop: '8px'}}>
                {docsStatus.map((doc, idx) => (
                  <li key={idx}>{DOCUMENTS.find(d => d.key === doc.key)?.label || doc.key} - {doc.uploaded ? 'Subido' : 'Faltante'}</li>
                ))}
              </ul>
            </div>
            {error && <div className="dashboard-doc-error">{error}</div>}
            <div className="dashboard-documents-footer">Your payment will be released immediately after verification.</div>
            {!verificacionEnviada ? (
              <button className="dashboard-verify-btn" disabled={!allUploaded} onClick={handleEnviarVerificacion}>Enviar a verificación</button>
            ) : (
              <div className="dashboard-documents-footer" style={{color:'#6366f1', fontWeight:'bold', marginTop:'18px'}}>Pendiente de verificación. Te notificaremos al correo para que puedas recibir tu pago.</div>
            )}
          </>
        )}
      </section>
      {/* Secciones informativas */}
      <section className="dashboard-info-section">
        <div className="dashboard-info-grid">
          <div className="dashboard-info-card">
            <div className="dashboard-info-icon">💸</div>
            <div className="dashboard-info-title">{t.fastPayments}</div>
            <div className="dashboard-info-desc">{t.fastPaymentsDesc}</div>
          </div>
          <div className="dashboard-info-card">
            <div className="dashboard-info-icon">💱</div>
            <div className="dashboard-info-title">{t.rates}</div>
            <div className="dashboard-info-desc">{t.ratesDesc}</div>
          </div>
          <div className="dashboard-info-card">
            <div className="dashboard-info-icon">🌎</div>
            <div className="dashboard-info-title">{t.directAccount}</div>
            <div className="dashboard-info-desc">{t.directAccountDesc}</div>
          </div>
        </div>
      </section>
      {/* Sección de análisis actualizada */}
      <section className="dashboard-analiza-section">
        <div className="dashboard-analiza-title">{t.analyze}</div>
        <div className="dashboard-analiza-desc">{t.analyzeDesc}</div>
        <div className="dashboard-analiza-subdesc">{t.analyzeSubdesc}</div>
        <div className="dashboard-analiza-grid dashboard-analiza-grid-v2">
          <div className="dashboard-analiza-card dashboard-analiza-card-v2">
            <div className="dashboard-analiza-label">{t.generalReport}</div>
            <div className="dashboard-analiza-title2">{t.generalReport}</div>
            <a href="#" className="dashboard-analiza-link">{t.demo} <span style={{fontSize:'1.1em'}}>↗</span></a>
            <ul className="dashboard-analiza-list">
              <li>🟣 {t.annualSub}</li>
              <li>🟣 {t.onlineUpdate}</li>
            </ul>
          </div>
          <div className="dashboard-analiza-card dashboard-analiza-card-v2">
            <div className="dashboard-analiza-label dashboard-analiza-label-orange">{t.uniqueReport} <span className="dashboard-analiza-label-small">{t.byIndustry}</span></div>
            <div className="dashboard-analiza-title2">{t.uniqueReport}</div>
            <a href="#" className="dashboard-analiza-link">{t.downloadDemo} <span style={{fontSize:'1.1em'}}>⬇️</span></a>
            <ul className="dashboard-analiza-list">
              <li>📊 {t.personalized}</li>
              <li>⏳ {t.period}</li>
              <li>📄 {t.excel}</li>
            </ul>
          </div>
        </div>
      </section>
      {/* Preguntas frecuentes (Acordeón) */}
      <section className="dashboard-faq-section">
        <div className="dashboard-faq-title">{t.faq}</div>
        <div className="dashboard-faq-list">
          {faqs.map((faq, idx) => (
            <div key={idx} className="dashboard-faq-item">
              <button className="dashboard-faq-question" onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                {t[faq.key]}
                <span className={`dashboard-faq-arrow${openFaq === idx ? ' open' : ''}`}>▼</span>
              </button>
              {openFaq === idx && (
                <div className="dashboard-faq-answer">{t[faq.answerKey]}</div>
              )}
            </div>
          ))}
        </div>
      </section>
      {/* Footer */}
      <footer className="dashboard-footer">
        <div className="dashboard-footer-content">
          <span>2025 Finkargo · Privacy · FAQ · Terms and conditions</span>
          <span>soporte@finkargo.com</span>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard; 