import React, { useState, useRef, useEffect } from 'react';
import './VerifyOTP.css';

const VerifyOTP = ({ email = 'usuario@correo.com', onEditEmail, onVerify, onResend }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [isResendActive, setIsResendActive] = useState(false);
  const inputsRef = useRef([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(t => t - 1), 1000);
      return () => clearInterval(interval);
    } else {
      setIsResendActive(true);
    }
  }, [timer]);

  const handleChange = (e, idx) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    if (!value) return;
    const newOtp = [...otp];
    newOtp[idx] = value[0];
    setOtp(newOtp);
    if (idx < 5 && value) {
      inputsRef.current[idx + 1].focus();
    }
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      inputsRef.current[idx - 1].focus();
    }
  };

  const handleResend = async () => {
    setTimer(60);
    setIsResendActive(false);
    setOtp(['', '', '', '', '', '']);
    if (onResend) {
      await onResend();
    }
  };

  const handleVerify = () => {
    if (onVerify) onVerify(otp.join(''));
  };

  return (
    <div className="otp-modal">
      <div className="otp-modal-content">
        <div className="otp-icon-loader" />
        <h2>Verify your identity</h2>
        <p>Ingresa el código para continuar con el registro.<br />
          Hemos enviado un código de verificación al correo <b>{email}</b> <span className="otp-edit" onClick={onEditEmail}>editar</span>
        </p>
        <div className="otp-inputs">
          {otp.map((digit, idx) => (
            <input
              key={idx}
              type="text"
              maxLength={1}
              value={digit}
              onChange={e => handleChange(e, idx)}
              onKeyDown={e => handleKeyDown(e, idx)}
              ref={el => inputsRef.current[idx] = el}
              className="otp-input"
            />
          ))}
        </div>
        <div className="otp-timer">
          Tu código vence en <b>00:{timer < 10 ? `0${timer}` : timer}s</b>
        </div>
        <button
          className="otp-resend"
          onClick={handleResend}
          disabled={!isResendActive}
        >
          Reenviar código
        </button>
        <button
          className="otp-verify-btn"
          disabled={otp.some(d => d === '')}
          onClick={handleVerify}
        >
          Verify code
        </button>
      </div>
    </div>
  );
};

export default VerifyOTP; 