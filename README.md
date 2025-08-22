# FinKargo Payments

Plataforma de pagos internacionales para exportadores chinos y proveedores internacionales. Permite recibir pagos en USD o moneda local con las mejores tasas de cambio.

## 🚀 Características

- **Pagos Internacionales**: Recibe pagos desde cualquier parte del mundo
- **Múltiples Monedas**: USD o moneda local (CNY para China)
- **Seguridad Garantizada**: Verificación de dos factores y encriptación avanzada
- **Procesamiento Rápido**: Pagos en tiempo real con confirmaciones instantáneas
- **Dashboard Intuitivo**: Visualización clara de pagos pendientes y completados

## 🛠️ Tecnologías Utilizadas

- **React 18**: Framework principal
- **React Router**: Navegación entre páginas
- **Framer Motion**: Animaciones fluidas
- **Lucide React**: Iconografía moderna
- **Styled Components**: Estilos CSS-in-JS
- **Axios**: Cliente HTTP para APIs

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── LandingPage.js      # Página principal
│   ├── LandingPage.css     # Estilos de landing
│   ├── Login.js            # Componente de login
│   ├── Register.js         # Componente de registro
│   ├── Dashboard.js        # Dashboard principal
│   ├── Auth.css           # Estilos de autenticación
│   └── Dashboard.css      # Estilos del dashboard
├── App.js                 # Componente principal
├── App.css               # Estilos globales
├── index.js              # Punto de entrada
└── index.css             # Estilos base
```

## 🎯 Flujo de Usuario

1. **Landing Page**: Información sobre la plataforma y opciones para comenzar
2. **Registro/Login**: Autenticación con correo corporativo
3. **Dashboard**: Visualización de pagos pendientes y gestión de transacciones

## 🚀 Instalación y Ejecución

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

### Instalación

1. Clona el repositorio:
```bash
git clone [url-del-repositorio]
cd finkargo-payments
```

2. Instala las dependencias:
```bash
npm install
```

3. Ejecuta el proyecto en modo desarrollo:
```bash
npm start
```

4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador

### Scripts Disponibles

- `npm start`: Ejecuta la aplicación en modo desarrollo
- `npm build`: Construye la aplicación para producción
- `npm test`: Ejecuta las pruebas
- `npm eject`: Expone la configuración de webpack (irreversible)

## 🎨 Diseño y UX

- **Diseño Responsivo**: Optimizado para móviles y desktop
- **Paleta de Colores**: Azul profesional con gradientes modernos
- **Tipografía**: Sistema de fuentes legible y accesible
- **Animaciones**: Transiciones suaves con Framer Motion

## 🔒 Seguridad

- Validación de formularios en el frontend
- Restricción de correos corporativos (no emails gratuitos)
- Encriptación de contraseñas
- Autenticación de dos factores (preparado para implementación)

## 📱 Responsive Design

La aplicación está optimizada para:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🔮 Próximas Funcionalidades

- [ ] Integración con proveedores de cambio de divisas
- [ ] Sistema de verificación "Verified by FinKargo"
- [ ] Opciones de pago diferido con intereses
- [ ] Descuentos por pago anticipado
- [ ] Notificaciones en tiempo real
- [ ] Historial completo de transacciones

## 📞 Soporte

Para soporte técnico o consultas sobre el proyecto, contacta al equipo de desarrollo.

---

**FinKargo Payments** - Simplificando los pagos internacionales 🌍 