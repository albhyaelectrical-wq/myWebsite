import { Link } from 'react-router-dom';
import './Products.css';

function Products() {
  return (
    <div className="products">
      <section className="page-header">
        <h1>Our Products</h1>
        <p className="page-subtitle">Comprehensive Transformer Solutions for Every Need</p>
      </section>

      <section className="products-grid">
        <div className="product-card">
          <div className="product-card-header">
            <div className="product-icon">⚡</div>
            <h2>Distribution Transformers</h2>
          </div>
          <div className="product-card-body">
            <p className="product-description">
              Our distribution transformers are designed for efficient power distribution in residential, 
              commercial, and industrial settings. Built with high-quality materials and advanced 
              engineering, these transformers ensure reliable performance and long service life.
            </p>
            <div className="product-features">
              <h3>Key Features</h3>
              <ul>
                <li>Low losses and high efficiency</li>
                <li>Compact design for easy installation</li>
                <li>Compliance with IS/IEC standards</li>
                <li>Available in various ratings up to 5000 kVA</li>
              </ul>
            </div>
            <div className="product-cta">
              <Link to="/contact" className="product-btn">Get Quote</Link>
            </div>
          </div>
        </div>

        <div className="product-card">
          <div className="product-card-header">
            <div className="product-icon">🔌</div>
            <h2>Power Transformers</h2>
          </div>
          <div className="product-card-body">
            <p className="product-description">
              High-capacity power transformers engineered for utility and industrial applications. 
              These transformers are designed to handle heavy loads and provide stable voltage 
              regulation under varying load conditions.
            </p>
            <div className="product-features">
              <h3>Key Features</h3>
              <ul>
                <li>High efficiency and reliability</li>
                <li>Robust construction for harsh environments</li>
                <li>Advanced cooling systems</li>
                <li>Customizable to specific requirements</li>
              </ul>
            </div>
            <div className="product-cta">
              <Link to="/contact" className="product-btn">Get Quote</Link>
            </div>
          </div>
        </div>

        <div className="product-card">
          <div className="product-card-header">
            <div className="product-icon">🛡️</div>
            <h2>Dry Type Transformers</h2>
          </div>
          <div className="product-card-body">
            <p className="product-description">
              Environmentally friendly dry type transformers that eliminate the need for oil, making 
              them ideal for indoor installations and environmentally sensitive areas. These transformers 
              offer enhanced safety and reduced maintenance requirements.
            </p>
            <div className="product-features">
              <h3>Key Features</h3>
              <ul>
                <li>No oil, fire-resistant design</li>
                <li>Low maintenance requirements</li>
                <li>Environmentally safe</li>
                <li>Ideal for indoor installations</li>
              </ul>
            </div>
            <div className="product-cta">
              <Link to="/contact" className="product-btn">Get Quote</Link>
            </div>
          </div>
        </div>

        <div className="product-card">
          <div className="product-card-header">
            <div className="product-icon">🔧</div>
            <h2>Repair & Maintenance</h2>
          </div>
          <div className="product-card-body">
            <p className="product-description">
              Comprehensive repair and maintenance services for all types of transformers. Our experienced 
              team provides on-site and workshop-based services to ensure optimal performance and extend 
              the life of your transformers.
            </p>
            <div className="product-features">
              <h3>Services Offered</h3>
              <ul>
                <li>Transformer rewinding</li>
                <li>Preventive maintenance</li>
                <li>Fault diagnosis and repair</li>
                <li>Oil testing and filtration</li>
              </ul>
            </div>
            <div className="product-cta">
              <Link to="/contact" className="product-btn">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Products;
