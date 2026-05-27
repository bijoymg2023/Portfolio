import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Rocket, Award, BookOpen } from 'lucide-react';
import { aboutText, stats } from '../data/portfolioData';
import './About.css';

const statIcons = [Rocket, BookOpen, Award];

function AnimatedCounter({ value, suffix = '', decimals = 0, isInView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);
    const factor = Math.pow(10, decimals);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.round(start * factor) / factor);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value, decimals]);

  return (
    <span className="stat__value gradient-text">
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}
      {suffix}
    </span>
  );
}

function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section className="about section" id="about" ref={sectionRef}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="section-label">About Me</span>
          <h2>
            Who I <span className="gradient-text">Am</span>
          </h2>
        </motion.div>

        <div className="about__content">
          <motion.div
            className="about__text glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p>{aboutText}</p>
          </motion.div>

          <div className="about__stats">
            {stats.map((stat, i) => {
              const Icon = statIcons[i];
              return (
                <motion.div
                  className="stat glass-card"
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                  viewport={{ once: true }}
                >
                  <div className="stat__icon-wrap">
                    <Icon size={24} />
                  </div>
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals || 0}
                    isInView={isInView}
                  />
                  <span className="stat__label">{stat.label}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
