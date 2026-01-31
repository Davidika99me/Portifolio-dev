import { useRef, useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, Keyboard } from 'swiper/modules';
import { ProjectModal } from '../../components/Modal/ProjectModal';
import proj1Img from "../../assets/images/Meu Primeiro Site.png"
import proj2Img from "../../assets/images/Achô Marketplace.png"
import proj3Img from "../../assets/images/Viveiro Sasso.png"
import proj4Img from "../../assets/images/Mistyc Monitora.png"

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './Projects.css';

export function Projects() {
 const swiperRef = useRef(null);
 const [selectedProject, setSelectedProject] = useState(null);
 const [isModalOpen, setIsModalOpen] = useState(false);

 const myProjects = [
  { 
   id: 1, 
   title: "Meu Primeiro Site", 
   tech: "HTML5 / CSS3", 
   image: proj1Img,
   description: "Meu primeiro projeto web, onde aprendi os fundamentos de HTML5 e CSS3. Um site responsivo e moderno.",
   features: [
    "Design responsivo",
    "Layout moderno e clean",
    "Código semântico"
   ],
   technologies: ["HTML5", "CSS3"],
   demoLink: "https://davidika99me.github.io/Projeto-final/",
   githubLink: "https://github.com/Davidika99me/Projeto-final#"
  },
  { 
   id: 2, 
   title: "Achô Marketplace", 
   tech: "React Native", 
   image: proj2Img,
   description: "Aplicativo mobile de marketplace desenvolvido com React Native, oferecendo uma experiência fluida de compra e venda.",
   features: [
    "Autenticação de usuários",
    "Sistema de busca avançada",
    "Integração com pagamentos"
   ],
   technologies: ["React Native", "TypeScript"],
   demoLink: "https://youtube.com/shorts/WOKr-3Ax4Ck?si=wHDwbtcgtxYs6Km_",
   githubLink: "https://github.com/Davidika99me/Acho-Marketplace"
  },
  { 
   id: 3, 
   title: "Viveiro Sasso", 
   tech: "React", 
   image: proj3Img,
   description: "Website institucional para um viveiro de plantas, com catálogo de produtos e sistema de orçamentos online.",
   features: [
    "Catálogo de produtos",
    "Sistema de orçamentos",
    "Galeria de fotos",
    "Formulário de contato"
   ],
   technologies: ["React", "Styled Components", "API ViaCep"],
   demoLink: "https://viveiro-sasso.vercel.app/",
   githubLink: "https://github.com/Davidika99me/Projeto_Viveiro_documentation"
  },
  { 
   id: 4, 
   title: "Mistyc Monitora", 
   tech: "C++", 
   image: proj4Img,
   description: "Sistema de monitoramento desenvolvido em C++ para controle e análise de dados em tempo real.",
   features: [
    "Monitoramento em tempo real",
    "Dashboard de métricas",
    "Alertas configuráveis",
    "Relatórios automáticos"
   ],
   technologies: ["C++", "Arduino", "MySQL"],
   demoLink: "https://youtu.be/tJ2KDcP56NU?si=b6oguV7sNTwL3kg8",
   githubLink: "https://github.com/Davidika99me/Mistyc-Monitora"
  },
 ];

 useEffect(() => {
  const timer = setTimeout(() => {
   if (swiperRef.current && swiperRef.current.swiper) {
    swiperRef.current.swiper.autoplay.start();
   }
  }, 500);
  return () => clearTimeout(timer);
 }, []);

 const handleProjectClick = (project) => {
  setSelectedProject(project);
  setIsModalOpen(true);
 };

 const closeModal = () => {
  setIsModalOpen(false);
  setTimeout(() => setSelectedProject(null), 300);
 };

 return (
  <section className="projects animate-fade" id="projects">
   <div className="projects-container">
    <Swiper
     ref={swiperRef}
     modules={[Autoplay, Pagination, Navigation, Keyboard]}
     spaceBetween={30}
     slidesPerView={1}
     centeredSlides={true}
     loop={true}
     speed={1000}
     autoplay={{
      delay: 2500,
      disableOnInteraction: false,
     }}
     keyboard={{ enabled: true }}
     navigation={true}
     pagination={{ clickable: true }}
     breakpoints={{
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
     }}
     className="mySwiper"
    >
     {myProjects.map((project) => (
      <SwiperSlide key={project.id}>
       <div className="project-card" onClick={() => handleProjectClick(project)}>
        <div className="project-image">
         <img src={project.image} alt={project.title} />
         <div className="project-overlay">
          <span className="project-tag">{project.tech}</span>
          <h3 className="project-title">{project.title}</h3>
          <div className="project-actions">
           <button className="btn-project primary">Ver Detalhes</button>
          </div>
         </div>
        </div>
       </div>
      </SwiperSlide>
     ))}
    </Swiper>
   </div>

   <ProjectModal 
    project={selectedProject}
    isOpen={isModalOpen}
    onClose={closeModal}
   />
  </section>
 );
}