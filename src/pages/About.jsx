import './About.css';

function About() {
  return (
    <div className="about">
      <section className="page-header">
        <h1>About Us</h1>
        <p className="page-subtitle">Leading Transformer Manufacturing Excellence Since Years</p>
      </section>

      <section className="about-content">
        <div className="content-section">
          <h2>Company Background</h2>
          <p>
            Albhya Electricals Pvt Ltd is a trusted name in the electrical transformer manufacturing 
            industry. Established with a vision to provide reliable and efficient power solutions, 
            we have built a reputation for quality, innovation, and customer satisfaction.
          </p>
          <p>
            Our commitment to excellence drives us to continuously improve our manufacturing processes 
            and deliver transformers that meet the highest industry standards. We understand the critical 
            role transformers play in power distribution and work diligently to ensure our products 
            contribute to stable and efficient electrical systems.
          </p>
          
          <div className="mission-vision">
            <div className="mission-card">
              <h3>🎯 Our Mission</h3>
              <p>To deliver world-class transformer solutions that power India's growth while maintaining the highest standards of quality and customer service.</p>
            </div>
            <div className="vision-card">
              <h3>👁️ Our Vision</h3>
              <p>To be the most trusted transformer manufacturer in India, known for innovation, reliability, and sustainable practices.</p>
            </div>
          </div>
        </div>

        <div className="content-section">
          <h2>Manufacturing Capacity</h2>
          <p>
            Our state-of-the-art manufacturing facility is equipped with modern machinery and advanced 
            production lines. We have the capacity to manufacture a wide range of transformers, from 
            small distribution transformers to large power transformers, catering to diverse industry needs.
          </p>
          <p>
            Our production capabilities include:
          </p>
          <ul className="feature-list">
            <li>Distribution Transformers (up to 5000 kVA)</li>
            <li>Power Transformers (up to 100 MVA)</li>
            <li>Dry Type Transformers (up to 10 MVA)</li>
            <li>Custom-designed transformers for specific applications</li>
          </ul>
        </div>

        <div className="content-section">
          <h2>Quality Assurance & Testing</h2>
          <p>
            Quality is at the heart of everything we do. Our comprehensive quality assurance program 
            ensures that every transformer leaving our facility meets stringent quality standards.
          </p>
          <p>
            Our testing facilities include:
          </p>
          <ul className="feature-list">
            <li>Routine tests as per IS/IEC standards</li>
            <li>Type tests for design validation</li>
            <li>Special tests for specific customer requirements</li>
            <li>Partial discharge testing</li>
            <li>Temperature rise tests</li>
            <li>Short circuit withstand tests</li>
          </ul>
          <p>
            All our transformers undergo rigorous testing before dispatch, ensuring reliability and 
            performance in real-world conditions. We maintain detailed quality records and provide 
            comprehensive test certificates with every product.
          </p>
        </div>
      </section>
    </div>
  );
}

export default About;
