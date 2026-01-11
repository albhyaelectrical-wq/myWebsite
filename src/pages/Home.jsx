import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import './Home.css';

// Animated counter component
function AnimatedCounter({ end, duration = 2000, suffix = '' }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

function Home() {
  return (
    <div className="home">
      {/* Hero Section with Background */}
      <section className="hero-section">
        <div className="hero-background-image"></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="hero-badge">ISO 9001:2015 Certified Company</span>
          <h1 className="hero-headline">
            Powering India's Future with
            <span className="hero-highlight"> Quality Transformers</span>
          </h1>
          <p className="hero-intro">
            Albhya Electricals Pvt Ltd is a leading manufacturer of high-quality power transformers, 
            committed to delivering reliable and efficient electrical solutions across India.
          </p>
          <div className="hero-buttons">
            <Link to="/products" className="hero-btn hero-btn-primary">
              Explore Products
            </Link>
            <Link to="/contact" className="hero-btn hero-btn-secondary">
              Get a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-number">
              <AnimatedCounter end={500} suffix="+" />
            </div>
            <div className="stat-label">Transformers Delivered</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">
              <AnimatedCounter end={100} suffix="+" />
            </div>
            <div className="stat-label">Happy Clients</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">
              <AnimatedCounter end={10} suffix="+" />
            </div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">
              <AnimatedCounter end={15} suffix="+" />
            </div>
            <div className="stat-label">States Served</div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-section">
        <h2 className="section-title">Why Choose Albhya Electricals?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">🏆</span>
            </div>
            <h3>Quality Assured</h3>
            <p>ISO 9001:2015 certified manufacturing with strict quality control at every stage</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">⚡</span>
            </div>
            <h3>On-Time Delivery</h3>
            <p>Committed to delivering your transformers within promised timelines</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">🔧</span>
            </div>
            <h3>After-Sales Support</h3>
            <p>Comprehensive maintenance and support services throughout product lifecycle</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">💰</span>
            </div>
            <h3>Competitive Pricing</h3>
            <p>Best-in-class transformers at industry-competitive prices</p>
          </div>
        </div>
      </section>

      {/* Featured Work Gallery */}
      <section className="featured-work">
        <h2 className="section-title">Our Recent Projects</h2>
        <div className="gallery-grid">
          <figure className="gallery-item gallery-item-large">
            <img
              src="/images/site-install-1.jpg"
              alt="Power Transformer Assembly"
              className="gallery-image gallery-image--contain"
            />
            <figcaption className="gallery-caption">
              <span className="caption-title">Power Transformer Assembly</span>
              <span className="caption-desc">High-capacity unit ready for dispatch</span>
            </figcaption>
          </figure>
          <figure className="gallery-item">
            <img
              src="/images/transformer-hero.jpg"
              alt="High-capacity transformer - product showcase"
              className="gallery-image"
            />
            <figcaption className="gallery-caption">
              <span className="caption-title">Product Showcase</span>
            </figcaption>
          </figure>
          <figure className="gallery-item">
            <img
              src="/images/site-install-2.jpg"
              alt="Commissioning at substation yard"
              className="gallery-image"
            />
            <figcaption className="gallery-caption">
              <span className="caption-title">On-site Commissioning</span>
            </figcaption>
          </figure>
          <figure className="gallery-item">
            <img
              src="/images/engineer-inspection.jpg"
              alt="Engineer inspecting transformers"
              className="gallery-image"
            />
            <figcaption className="gallery-caption">
              <span className="caption-title">Quality Inspection</span>
            </figcaption>
          </figure>
        </div>
        <div className="gallery-cta">
          <Link to="/infrastructure" className="view-more-btn">
            View All Projects →
          </Link>
        </div>
      </section>

      {/* Product Categories */}
      <section className="product-categories">
        <h2 className="section-title">Our Product Range</h2>
        <div className="categories-grid">
          <div className="category-card">
            <div className="category-icon-wrapper">
              <span className="category-icon">⚡</span>
            </div>
            <h3>Distribution Transformers</h3>
            <p>Efficient and reliable distribution transformers for residential and commercial applications.</p>
            <Link to="/products" className="category-link">Learn More →</Link>
          </div>
          <div className="category-card">
            <div className="category-icon-wrapper">
              <span className="category-icon">🔌</span>
            </div>
            <h3>Power Transformers</h3>
            <p>High-capacity power transformers designed for industrial and utility applications.</p>
            <Link to="/products" className="category-link">Learn More →</Link>
          </div>
          <div className="category-card">
            <div className="category-icon-wrapper">
              <span className="category-icon">🛡️</span>
            </div>
            <h3>Dry Type Transformers</h3>
            <p>Environmentally friendly dry type transformers with enhanced safety features.</p>
            <Link to="/products" className="category-link">Learn More →</Link>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="certifications-section">
        <h2 className="section-title">Trusted & Certified</h2>
        <p className="section-subtitle">Our certifications reflect our commitment to quality and excellence</p>
        <div className="certifications-grid">
          <div className="cert-item">
            <img 
              src="https://p7.hiclipart.com/preview/158/508/41/logo-international-organization-for-standardization-iso-9000-iso-13485-iso-9001.jpg" 
              alt="ISO Certified" 
              className="cert-icon-image-small"
            />
            <h4>ISO 9001:2015</h4>
            <p className="cert-desc">Quality Management</p>
          </div>
          <div className="cert-item">
            <img 
              src="https://static.wixstatic.com/media/f41942_84c31c591b62441f9560d122da1c4c4d~mv2.png/v1/fill/w_568,h_284,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/f41942_84c31c591b62441f9560d122da1c4c4d~mv2.png" 
              alt="BIS Certified" 
              className="cert-icon-image-small"
            />
            <h4>BIS Certified</h4>
            <p className="cert-desc">Bureau of Indian Standards</p>
          </div>
          <div className="cert-item">
            <img 
              src="https://e7.pngegg.com/pngimages/725/47/png-clipart-government-of-india-ministry-of-micro-small-and-medium-enterprises-small-business-india-text-logo.png" 
              alt="MSME Registered" 
              className="cert-icon-image-small"
            />
            <h4>MSME Registered</h4>
            <p className="cert-desc">Govt. of India</p>
          </div>
          <div className="cert-item">
            <img 
              src="https://cdn-prod.mybharats.in/events/17052955243640.png" 
              alt="Startup India Recognized" 
              className="cert-icon-image-small"
            />
            <h4>Startup India</h4>
            <p className="cert-desc">DPIIT Recognized</p>
          </div>
        </div>

        <div className="certs-download-cta">
          <Link to="/certifications#downloads" className="certs-link-button">
            <span className="btn-icon">📄</span>
            View Registrations & Certifications (PDF)
          </Link>
        </div>
      </section>

      {/* Testimonial / Trust Section */}
      <section className="trust-section">
        <div className="trust-content">
          <h2>Trusted by Industries Across India</h2>
          <p>
            From state electricity boards to private industries, our transformers power critical 
            infrastructure across the nation. We are proud to be a reliable partner for 
            India's growing power needs.
          </p>
          <div className="trust-badges">
            <div className="trust-badge">
              <span className="badge-icon">🏭</span>
              <span>Industrial</span>
            </div>
            <div className="trust-badge">
              <span className="badge-icon">🏢</span>
              <span>Commercial</span>
            </div>
            <div className="trust-badge">
              <span className="badge-icon">⚡</span>
              <span>Utilities</span>
            </div>
            <div className="trust-badge">
              <span className="badge-icon">🏗️</span>
              <span>Infrastructure</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Power Your Business?</h2>
          <p>Get in touch with us for reliable transformer solutions tailored to your needs.</p>
          <div className="cta-buttons">
            <Link to="/contact" className="cta-button cta-button-primary">
              Request a Quote
            </Link>
            <a href="tel:+918109211149" className="cta-button cta-button-secondary">
              📞 Call Now: +91 8109211149
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
