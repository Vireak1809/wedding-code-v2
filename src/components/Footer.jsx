import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <h2>ហុងលី & រីម៉ា</h2>
            <p>សិរីសួស្ដីអាពាហ៍ពិពាហ៍</p>
          </div>
          <div className="footer-contact">
            <h3>ទំនាក់ទំនង</h3>
            <p>📞 012 345 678</p>
            <p>✉️ hongly.rima@wedding.com</p>
          </div>
          <div className="footer-social">
            <h3>តាមដាន</h3>
            <div className="social-icons">
              <a href="#" aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" aria-label="Instagram">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" aria-label="Telegram">
                <i className="bi bi-telegram"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 ហុងលី & រីម៉ា. រក្សាសិទ្ធិគ្រប់យ៉ាង។</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;