import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Maximize2, Minimize2, FileText, ExternalLink } from 'lucide-react';
import './Resume.css';

function Resume() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="resume section" id="resume">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="section-label">Resume</span>
          <h2>
            My <span className="gradient-text">Resume</span>
          </h2>
          <p className="section-subtitle">
            A quick look at my qualifications, experience, and skills.
          </p>
        </motion.div>

        <motion.div
          className={`resume__viewer glass-card ${isExpanded ? 'resume__viewer--expanded' : ''}`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {/* Toolbar */}
          <div className="resume__toolbar">
            <div className="resume__toolbar-left">
              <FileText size={18} />
              <span className="resume__filename">Bijoy_Mathew_George_Resume.pdf</span>
            </div>
            <div className="resume__toolbar-right">
              <button
                className="resume__toolbar-btn"
                onClick={() => setIsExpanded(!isExpanded)}
                aria-label={isExpanded ? 'Minimize' : 'Maximize'}
                title={isExpanded ? 'Minimize' : 'Maximize'}
              >
                {isExpanded ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              </button>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="resume__toolbar-btn"
                title="Open in new tab"
                aria-label="Open in new tab"
              >
                <ExternalLink size={18} />
              </a>
              <a
                href="/resume.pdf"
                download="Bijoy_Mathew_George_Resume.pdf"
                className="resume__download-btn"
              >
                <Download size={16} />
                Download
              </a>
            </div>
          </div>

          {/* PDF Embed */}
          <div className="resume__embed-wrap">
            <iframe
              src="/resume.pdf"
              className="resume__embed"
              title="Bijoy Mathew George Resume"
            />
            {/* Fallback for mobile / browsers that don't render PDFs inline */}
            <div className="resume__fallback">
              <FileText size={48} />
              <p>PDF preview isn't supported in this browser.</p>
              <div className="resume__fallback-actions">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <ExternalLink size={18} />
                  Open Resume
                </a>
                <a
                  href="/resume.pdf"
                  download="Bijoy_Mathew_George_Resume.pdf"
                  className="btn btn-secondary"
                >
                  <Download size={18} />
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Resume;
