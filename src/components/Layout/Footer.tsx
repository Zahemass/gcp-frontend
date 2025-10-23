import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="footer-modern">
      <div className="footer-gradient"></div>
      <div className="container-fluid">
        <div className="footer-content">
          <div className="footer-left">
            <div className="footer-brand">
              <div className="footer-logo">
                <i className="bi bi-layers-half"></i>
              </div>
              <div>
                <div className="footer-title">CaseFlow AI</div>
                <div className="footer-subtitle">© {new Date().getFullYear()} • Powered by AI</div>
              </div>
            </div>
          </div>

          <div className="footer-center">
            <div className="footer-stats">
              <div className="stat-item">
                <span className="stat-value">1.2K</span>
                <span className="stat-label">Cases</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-value">15K</span>
                <span className="stat-label">Documents</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-value">99.9%</span>
                <span className="stat-label">Uptime</span>
              </div>
            </div>
          </div>

          <div className="footer-right">
            <div className="footer-links">
              <a href="#" className="footer-link">
                <i className="bi bi-shield-check"></i>
                <span>Privacy</span>
              </a>
              <a href="#" className="footer-link">
                <i className="bi bi-file-text"></i>
                <span>Terms</span>
              </a>
              <a href="#" className="footer-link">
                <i className="bi bi-headset"></i>
                <span>Support</span>
              </a>
            </div>
            
            <div className="footer-social">
              <a href="#" className="social-icon">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="bi bi-github"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;