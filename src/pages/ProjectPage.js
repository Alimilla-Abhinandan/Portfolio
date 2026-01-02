import React, { useContext } from 'react';
import { ServiceContext } from '../ServiceContext';
import './ProjectExPage.css';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const ProjectPage = () => {
  const { isDarkMode } = useContext(ServiceContext);

  // You can easily add more projects to this array
  const projects = [
    {
      title: "DigiChit",
      description: "A digital solution for transparent and secure chit fund management.",
      image: "/digichit.png",
      tech: ["React", "Node.js", "Express.js", "MongoDB"],
      repo: "https://github.com/Alimilla-Abhinandan/DigiChit",
      hosted: "https://digi-chit.vercel.app/"
    },
    {
      title: "FaceAttend",
      description: " A system that automates attendance using facial recognition.",
      image: "/FaceAttend.png",
      tech: ["React Native", "Node.js", "FaceNet", "MongoDB"],
      repo: "https://github.com/Alimilla-Abhinandan/FaceAttend",
      hosted: "https://faceattendai.netlify.app/"
    },
    {
      title: "KarmaSync",
      description: "An intuitive project management tool to organize, assign, and complete tasks with ease.",
      image: "/karmasync.png",
      tech: ["React", "Node.js", "Express.js", "MongoDB"],
      repo: null,
      hosted: "https://karmasync.vercel.app/"
    }
  ];

  return (
    <section className={`work_page ${isDarkMode ? 'dark' : 'light'}`} id="my-work">
      <div className="proj_header_main">
        <h2>My <span>Projects</span></h2>
        <p>A selection of my technical builds and business solutions.</p>
      </div>

      <div className="project_grid">
        {projects.map((project, index) => (
          <div className="project_card" key={index} data-aos="fade-up" data-aos-duration="1000">
            <div className="project_image_container">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="project_content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project_tech_stack">
                {project.tech.map((t, idx) => (
                  <span key={idx} className="tech_tag">{t}</span>
                ))}
              </div>

              <div className="project_card_footer">
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noopener noreferrer" className="footer_btn repo_btn" title="GitHub Repository">
                    <FaGithub />
                  </a>
                )}
                {project.hosted && (
                  <a href={project.hosted} target="_blank" rel="noopener noreferrer" className="footer_btn live_btn" title="Live Demo">
                    <FaExternalLinkAlt />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectPage;
