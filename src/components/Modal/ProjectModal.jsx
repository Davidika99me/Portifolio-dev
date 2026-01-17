import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import './ProjectModal.css';

export function ProjectModal({ project, isOpen, onClose }) {

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);


  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

 
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);


  if (!isOpen || !project) return null;


  return createPortal(
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        {/* Botão Fechar */}
        <button className="modal-close" onClick={onClose} aria-label="Fechar modal">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M18 6L6 18M6 6l12 12" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>

       
        <div className="modal-image">
          <img src={project.image} alt={project.title} />
        </div>

       
        <div className="modal-body">
          <span className="modal-tag">{project.tech}</span>
          <h2 className="modal-title">{project.title}</h2>
          
          <div className="modal-description">
            <p>{project.description}</p>
          </div>

          {project.features && (
            <div className="modal-features">
              <h3>Funcionalidades</h3>
              <ul>
                {project.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          {project.technologies && (
            <div className="modal-technologies">
              <h3>Tecnologias</h3>
              <div className="tech-tags">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          )}

          
          <div className="modal-actions">
            {project.demoLink && (
              <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="btn-modal primary">
                Ver Demo
              </a>
            )}
            {project.githubLink && (
              <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="btn-modal secondary">
                Ver Código
              </a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body // Alvo do Portal
  );
}