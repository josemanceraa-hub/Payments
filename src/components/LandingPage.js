import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, DollarSign, Globe, Shield, Zap } from 'lucide-react';
import { ReactComponent as Logo } from '../assets/logo.svg';
import './LandingPage.css';
import globoImg from '../assets/globo.png';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/register');
  };

  const handleSignIn = () => {
    navigate('/login');
  };

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <div className="container header-flex">
          <div className="logo">
            <Logo className="logo-svg" alt="Logo Finkargo" />
          </div>
          <nav className="nav-menu">
            <a href="#" className="nav-link">¿Eres Finkargo?</a>
            <a href="#" className="nav-link">Soluciones</a>
            <a href="#" className="nav-link">Ubicación</a>
            <a href="#" className="nav-link">Contacto</a>
          </nav>
          <div className="header-actions">
            <button className="btn btn-secondary" onClick={handleSignIn}>
              Iniciar sesión
            </button>
            <button className="btn btn-primary" onClick={handleGetStarted}>
              Crea tu cuenta
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero vex-hero">
        <div className="container vex-hero-content">
          <div className="vex-hero-text">
            <h1 className="vex-title">VEX</h1>
            <h2 className="vex-subtitle">Expande tu negocio con la red global de exportadores</h2>
            <p className="vex-description">
              Recibe conexiones directas con importadores verificados, inteligencia de mercado y recursos especializados que impulsan tu crecimiento internacional.
            </p>
            <button className="btn btn-primary vex-cta" onClick={handleGetStarted}>
              Ahora
            </button>
          </div>
          <div className="vex-hero-image">
            <img src={globoImg} alt="Globo terráqueo" className="globo-img" />
          </div>
        </div>
      </section>

      {/* Cómo funciona VEX */}
      <section className="como-funciona">
        <div className="container">
          <div className="como-funciona-header">
            <h2>¿Cómo funciona VEX?</h2>
            <p className="como-funciona-subtitle">Recibe pagos internacionales en 4 pasos</p>
          </div>
          <div className="pasos-grid">
            <div className="paso-card">
              <div className="paso-numero">1</div>
              <h3>Regístrate</h3>
              <p>Crea tu perfil de exportador en minutos con información básica de tu empresa</p>
            </div>
            <div className="paso-card">
              <div className="paso-numero">2</div>
              <h3>Conecta</h3>
              <p>Recibe conexiones directas con importadores verificados de todo el mundo</p>
            </div>
            <div className="paso-card">
              <div className="paso-numero">3</div>
              <h3>Negocia</h3>
              <p>Accede a inteligencia de mercado y herramientas especializadas para cerrar mejores acuerdos</p>
            </div>
            <div className="paso-card">
              <div className="paso-numero">4</div>
              <h3>Crece</h3>
              <p>Expande tu negocio internacional con recursos y soporte especializado</p>
            </div>
          </div>
          <div className="como-funciona-subtitle-bottom">
            <p>Todo digital. Todo transparente. Todo bajo tu control.</p>
          </div>
          <div className="como-funciona-cta">
            <button className="btn btn-primary" onClick={handleGetStarted}>
              Crea ahora
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <motion.div 
            className="features-grid"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="feature-card">
              <div className="feature-icon">
                <Globe size={32} />
              </div>
              <h3>Pagos Internacionales</h3>
              <p>Recibe pagos desde cualquier parte del mundo en USD o tu moneda local</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <Shield size={32} />
              </div>
              <h3>Seguridad Garantizada</h3>
              <p>Transacciones seguras con verificación de dos factores y encriptación avanzada</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <Zap size={32} />
              </div>
              <h3>Procesamiento Rápido</h3>
              <p>Pagos procesados en tiempo real con confirmaciones instantáneas</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h2>¿Listo para recibir tus pagos?</h2>
            <p>Únete a miles de exportadores que ya confían en FinKargo</p>
            <button className="btn btn-primary" onClick={handleGetStarted}>
              Crear cuenta gratuita
              <ArrowRight size={20} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <h3>FinKargo</h3>
              <p>Plataforma de pagos internacionales</p>
            </div>
            <div className="footer-links">
              <div className="footer-section">
                <h4>Producto</h4>
                <ul>
                  <li><a href="#features">Características</a></li>
                  <li><a href="#pricing">Precios</a></li>
                  <li><a href="#security">Seguridad</a></li>
                </ul>
              </div>
              <div className="footer-section">
                <h4>Soporte</h4>
                <ul>
                  <li><a href="#help">Ayuda</a></li>
                  <li><a href="#contact">Contacto</a></li>
                  <li><a href="#docs">Documentación</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 FinKargo. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage; 