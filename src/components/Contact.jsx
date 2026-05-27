import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';
import './Contact.css';

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    value: 'bijoymg2023',
    href: personalInfo.github,
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'bijoymg03',
    href: personalInfo.linkedin,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
  },
];

function Contact() {
  const year = new Date().getFullYear();

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="section-label">Get In Touch</span>
          <h2>
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="section-subtitle">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, feel free to reach out!
          </p>
        </motion.div>

        <div className="contact__grid">
          {contactLinks.map((link, i) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="contact-card glass-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
              >
                <div className="contact-card__icon">
                  <Icon size={24} />
                </div>
                <div className="contact-card__text">
                  <span className="contact-card__label">{link.label}</span>
                  <span className="contact-card__value">{link.value}</span>
                </div>
              </motion.a>
            );
          })}
        </div>

        <motion.div
          className="contact__location"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <MapPin size={16} />
          <span>Based in Kerala, India</span>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer__content">
            <p className="footer__text">
              Designed & Built by <span className="gradient-text">Bijoy Mathew George</span>
            </p>
            <p className="footer__copyright">
              © {year} All Rights Reserved
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
}

export default Contact;
