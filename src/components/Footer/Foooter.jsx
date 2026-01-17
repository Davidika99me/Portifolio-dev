import './Footer.css'
import { FaLinkedinIn, FaGithub,  FaInstagram, FaEnvelope } from 'react-icons/fa'

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-line"></div>
        
        <div className="footer-content">
          {/* Logo ou Nome Tech */}
          <div className="footer-brand">
            <span className="brand-dot"></span>
            David Moreto
          </div>

          {/* Redes Sociais */}
          <div className="footer-socials">
            <a href="https://www.linkedin.com/in/david-moreto" target="_blank" rel="noreferrer" className="social-link">
              <FaLinkedinIn />
            </a>
            <a href="https://github.com/Davidika99me" target="_blank" rel="noreferrer" className="social-link">
              <FaGithub />
            </a>
            <a href="mailto:lucadavid303@gmail.com" className="social-link">
              <FaEnvelope/>
            </a>
            <a href="https://instagram.com/dsilv_a938" target="_blank" rel="noreferrer" className="social-link">
              <FaInstagram />
            </a>
          </div>

          {/* Copyright Estilo Código */}
          <div className="footer-copyright">
            <p>© {currentYear} Todos direitos Reservados</p>
            <p className="footer-dev">DESENVOLVIDO EM REACT</p>
          </div>
        </div>
      </div>
    </footer>
  )
}