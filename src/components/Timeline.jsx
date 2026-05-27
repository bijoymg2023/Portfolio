import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, School, Briefcase, Calendar } from 'lucide-react';
import { education, experience } from '../data/portfolioData';
import './Timeline.css';

const iconMap = {
  GraduationCap,
  School,
  Briefcase,
};

function TimelineItem({ item, index, isLeft }) {
  return (
    <motion.div
      className={`timeline-item ${isLeft ? 'timeline-item--left' : 'timeline-item--right'}`}
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      viewport={{ once: true, margin: '-50px' }}
    >
      <div className="timeline-item__dot">
        {iconMap[item.icon] &&
          (() => {
            const Icon = iconMap[item.icon];
            return <Icon size={16} />;
          })()}
      </div>

      <div className="timeline-item__card glass-card">
        <div className="timeline-item__header">
          <h3 className="timeline-item__title">{item.title}</h3>
          <span className="timeline-item__org">{item.organization}</span>
          {item.type && <span className="timeline-item__type">{item.type}</span>}
        </div>

        <div className="timeline-item__date">
          <Calendar size={14} />
          <span>{item.period}</span>
        </div>

        <ul className="timeline-item__details">
          {item.details.map((detail, i) => (
            <li key={i}>{detail}</li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function Timeline() {
  const lineRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!lineRef.current || !sectionRef.current) return;
      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      const windowHeight = window.innerHeight;

      let progress = 0;
      if (sectionTop < windowHeight) {
        progress = Math.min(1, Math.max(0, (windowHeight - sectionTop) / (sectionHeight + windowHeight * 0.5)));
      }

      lineRef.current.style.height = `${progress * 100}%`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const allItems = [
    ...experience.map((e) => ({ ...e, kind: 'experience' })),
    ...education.map((e) => ({ ...e, kind: 'education' })),
  ];

  return (
    <section className="timeline section" id="timeline" ref={sectionRef}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="section-label">Journey</span>
          <h2>
            Experience & <span className="gradient-text">Education</span>
          </h2>
        </motion.div>

        <div className="timeline__wrapper">
          <div className="timeline__line">
            <div className="timeline__line-fill" ref={lineRef} />
          </div>

          {allItems.map((item, i) => (
            <TimelineItem
              key={item.id}
              item={item}
              index={i}
              isLeft={i % 2 === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Timeline;
