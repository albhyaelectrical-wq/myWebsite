import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section footer-company">
            <div className="footer-logo-section">
              <img src="/images/albhyalogo.png" alt="Albhya Electricals" className="footer-logo-img" />
            </div>
            <p className="footer-tagline">Powering Trust with Quality Transformers</p>
            <div className="footer-contact-info">
              <a href="tel:+918109211149" className="footer-phone">
                📞 +91 8109211149
              </a>
              <a href="mailto:albhyaelectrical@gmail.com" className="footer-email">
                ✉️ albhyaelectrical@gmail.com
              </a>
            </div>
            <p className="footer-address">
              📍 52/3/22, Rahu Khedi,<br />
              Near Mangliya Toll Tax,<br />
              Indore, Madhya Pradesh
            </p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/products">Products</a></li>
              <li><a href="/infrastructure">Infrastructure</a></li>
              <li><a href="/certifications">Certifications</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section footer-certifications">
            <h4>Certifications</h4>
            <div className="footer-certs-simple">
              <img 
                src="https://p7.hiclipart.com/preview/158/508/41/logo-international-organization-for-standardization-iso-9000-iso-13485-iso-9001.jpg" 
                alt="ISO Certified" 
                className="footer-cert-icon-large"
              />
              <img 
                src="https://static.wixstatic.com/media/f41942_84c31c591b62441f9560d122da1c4c4d~mv2.png/v1/fill/w_568,h_284,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/f41942_84c31c591b62441f9560d122da1c4c4d~mv2.png" 
                alt="BIS Certified" 
                className="footer-cert-icon-large"
              />
              <img 
                src="https://e7.pngegg.com/pngimages/725/47/png-clipart-government-of-india-ministry-of-micro-small-and-medium-enterprises-small-business-india-text-logo.png" 
                alt="MSME Registered" 
                className="footer-cert-icon-large"
              />
              <img 
                src="https://cdn-prod.mybharats.in/events/17052955243640.png" 
                alt="Startup India" 
                className="footer-cert-icon-large"
              />
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} Albhya Electricals Pvt Ltd. All rights reserved.
          </p>
          <p className="footer-meta">
            IEC: ABDCA9558L | 
            {' '}Developed by{' '}
            <a href="https://www.vqsystems.com/" target="_blank" rel="noopener noreferrer" className="vqsystems-link">
              vQsystems
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

