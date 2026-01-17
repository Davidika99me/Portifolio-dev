import './About.css'
import { FaCode, FaMobileAlt, FaProjectDiagram, FaGitAlt } from 'react-icons/fa'
import { SiMysql, SiMongodb, SiPython } from 'react-icons/si'

export function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        {/* Lado Esquerdo: Serviços com animação fade-in */}
        <div className="about-services animate-fade">
          <div className="service-item">
            <div className="service-icon-wrapper">
              <FaCode className="service-icon" />
            </div>
            <span>Desenvolvimento Web</span>
          </div>

          <div className="service-item">
            <div className="service-icon-wrapper">
              <FaMobileAlt className="service-icon" />
            </div>
            <span>Desenvolvimento Mobile</span>
          </div>

          <div className="service-item">
            <div className="service-icon-wrapper">
              <FaProjectDiagram className="service-icon" />
            </div>
            <span>Modelagem de Projetos</span>
          </div>
          
          <div className="timeline-line"></div>
        </div>

        {/* Lado Direito: Conteúdo */}
        <div className="about-content animate-fade">
          <p>
            Comecei minha jornada na programação em 2023 com o projeto do Meu Primeiro Site. <br />
            Onde fiz um site apenas com HTML e CSS sobre uma das ODS da ONU. Desde então, 
            dedico-me a me aprofundar em novos estudos na área com foco em me tornar um desenvolvedor
            de aplicações web e mobile.
          </p>

          <div className="tech-stack">
            <h4 className="stack-label">Outras Tecnologias:</h4>
            <div className="stack-grid">
              {/* Tech Items usando a transição suave do sistema */}
              <div className="tech-item" title="Git">
                <FaGitAlt />
                <span>Git</span>
              </div>
              <div className="tech-item" title="SQL">
                <SiMysql />
                <span>SQL</span>
              </div>
              <div className="tech-item" title="MongoDB">
                <SiMongodb />
                <span>MongoDB</span>
              </div>
              <div className="tech-item" title="Python">
                <SiPython/>
                <span>Python</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}