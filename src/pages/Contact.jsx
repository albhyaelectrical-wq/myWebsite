import './Contact.css';

function Contact() {
  return (
    <div className="contact">
      <section className="page-header">
        <h1>Contact Us</h1>
        <p className="page-subtitle">Get in Touch with Our Team</p>
      </section>

      <section className="contact-content">
        <div className="contact-details-container">
          <div className="contact-info-section">
            <h2>Contact Details</h2>
            <div className="contact-info">
              <div className="info-item">
                <div className="info-icon">📞</div>
                <div>
                  <h3>Phone</h3>
                  <p><a href="tel:+918109211149">+91 8109211149</a></p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">✉️</div>
                <div>
                  <h3>Email</h3>
                  <p><a href="mailto:albhyaelectrical@gmail.com">albhyaelectrical@gmail.com</a></p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">📍</div>
                <div>
                  <h3>Address</h3>
                  <p>
                    Albhya Electricals Pvt Ltd<br />
                    52/3/22, Rahu Khedi,<br />
                    Near Mangliya Toll Tax,<br />
                    Indore, Madhya Pradesh
                  </p>
                </div>
              </div>
            </div>
            <a 
              href="https://wa.me/918109211149" 
              className="whatsapp-button"
              target="_blank"
              rel="noopener noreferrer"
            >
              💬 Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="map-section">
          <h2>Find Us</h2>
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps?q=22.8284,75.9336&hl=en&z=15&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Albhya Electricals - 52/3/22, Rahu Khedi, Near Mangliya Toll Tax, Indore"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;

