import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Shield, Network, Code, Globe, Wrench, Award, ShieldCheck, Bug } from 'lucide-react';
import { skills, certifications } from '../data/portfolioData';
import './Skills.css';

const iconMap = { Shield, Network, Code, Globe, Wrench, Award, ShieldCheck, Bug };

function SkillBar({ name, level, delay }) {
  const barRef = useRef(null);
  const isInView = useInView(barRef, { once: true, margin: '-50px' });

  return (
    <div className="skill-bar" ref={barRef}>
      <div className="skill-bar__header">
        <span className="skill-bar__name">{name}</span>
        <span className="skill-bar__level">{level}%</span>
      </div>
      <div className="skill-bar__track">
        <motion.div
          className="skill-bar__fill"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: delay, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="section-label">Expertise</span>
          <h2>
            Skills & <span className="gradient-text">Certifications</span>
          </h2>
        </motion.div>

        {/* Skills Grid */}
        <div className="skills__grid">
          {skills.map((category, catIndex) => {
            const Icon = iconMap[category.icon] || Code;
            return (
              <motion.div
                className="skill-category glass-card"
                key={category.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                viewport={{ once: true, margin: '-30px' }}
              >
                <div className="skill-category__header">
                  <div className="skill-category__icon">
                    <Icon size={20} />
                  </div>
                  <h3 className="skill-category__title">{category.category}</h3>
                </div>

                <div className="skill-category__bars">
                  {category.items.map((skill, skillIndex) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      delay={catIndex * 0.1 + skillIndex * 0.1}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications */}
        <motion.div
          className="certs"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="certs__title">
            <Award size={24} />
            Certifications & Workshops
          </h3>

          <div className="certs__grid">
            {certifications.map((cert, i) => {
              const Icon = iconMap[cert.icon] || Award;
              return (
                <motion.div
                  className="cert-badge glass-card"
                  key={cert.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.12 }}
                  viewport={{ once: true }}
                >
                  <div className="cert-badge__shimmer" />
                  <div className="cert-badge__icon">
                    <Icon size={24} />
                  </div>
                  <div className="cert-badge__text">
                    <span className="cert-badge__name">{cert.title}</span>
                    <span className="cert-badge__issuer">{cert.issuer}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
