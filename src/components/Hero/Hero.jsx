import './Hero.css'
import { SiHtml5, SiCss3 } from 'react-icons/si'
import { FaReact, FaNodeJs } from 'react-icons/fa'
import profile from '../../assets/images/profile.png'
import FloatingCubes from '../FloatingCubes/FloatingCubes'

export function Hero() {
  // Defina suas informações aqui para facilitar a manutenção
  const linkedInUrl = "https://www.linkedin.com/in/david-moreto";
  const email = "mailto:lucadavid303@gmail.com";

  return (
    <section className="hero">
      <div className="hero-grid" />
      <FloatingCubes />

      <div className="hero-content">
        <div className="hero-text animate-fade">
          <span className="hero-intro">Olá, sou o </span>
          <h1>David</h1>
          <h2>Desenvolvedor Full Stack</h2>

          <div className="hero-actions">
            {/* Link para o LinkedIn */}
            <a 
              href={linkedInUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn primary"
            >
              Saiba mais
            </a>

            {/* Link para abrir o E-mail */}
            <a 
              href={`mailto:${email}`} 
              className="btn secondary"
            >
              Contate me
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-glow animate-pulse" />

          <div className="image-wrapper">
            <img src={profile} alt="David" />
          </div>

          <FaReact className="floating-icon arc arc-cw react" />
          <SiHtml5 className="floating-icon arc arc-ccw html" />
          <FaNodeJs className="floating-icon arc arc-cw node" />
          <SiCss3 className="floating-icon arc arc-ccw css" />
        </div>
      </div>
    </section>
  )
}