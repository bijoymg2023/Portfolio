import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, ChevronRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projects } from '../data/portfolioData';
import './Projects.css';

function ProjectCard({ project, onClick }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  };

  return (
    <motion.div
      className={`project-card glass-card ${project.featured ? 'project-card--featured' : ''}`}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(project)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: '-50px' }}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${project.title}`}
    >
      {project.featured && <div className="project-card__featured-badge">Featured</div>}

      <div className="project-card__header">
        <h3 className="project-card__title">{project.title}</h3>
        <span className="project-card__subtitle">{project.subtitle}</span>
      </div>

      <p className="project-card__description">{project.description}</p>

      <div className="project-card__tech">
        {project.techStack.slice(0, 5).map((tech) => (
          <span className="tech-pill" key={tech}>{tech}</span>
        ))}
        {project.techStack.length > 5 && (
          <span className="tech-pill">+{project.techStack.length - 5}</span>
        )}
      </div>

      <div className="project-card__footer">
        <span className="project-card__period">
          <Calendar size={14} />
          {project.period}
        </span>
        <span className="project-card__cta">
          Learn More <ChevronRight size={16} />
        </span>
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      className="project-modal__overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="project-modal glass-card"
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 40 }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="project-modal__close" onClick={onClose} aria-label="Close modal">
          <X size={24} />
        </button>

        <div className="project-modal__header">
          <h3 className="project-modal__title gradient-text">{project.title}</h3>
          <span className="project-modal__subtitle">{project.subtitle}</span>
          <div className="project-modal__meta">
            <span className="project-modal__period">
              <Calendar size={14} />
              {project.period}
            </span>
          </div>
        </div>

        <div className="project-modal__tech">
          {project.techStack.map((tech) => (
            <span className="tech-pill" key={tech}>{tech}</span>
          ))}
        </div>

        <div className="project-modal__details">
          <h4>Key Highlights</h4>
          <ul>
            {project.details.map((detail, i) => (
              <li key={i}>{detail}</li>
            ))}
          </ul>
        </div>

        {project.tools && (
          <div className="project-modal__tools">
            <h4>Tools & Technologies</h4>
            <p>{project.tools}</p>
          </div>
        )}

        <div className="project-modal__actions">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <GithubIcon size={18} />
            View on GitHub
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="section-label">Portfolio</span>
          <h2>
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Here are some of the projects I've built — from IoT systems to AI-powered web apps.
          </p>
        </motion.div>

        <div className="projects__grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

export default Projects;
