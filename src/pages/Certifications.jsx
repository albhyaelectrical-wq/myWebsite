import './Certifications.css';

function Certifications() {
  const pdfs = [
    {
      title: 'Gumasta Registration',
      file: 'Gumasta_ALBHYA ELECTRICAL PRIVATE LIMITED.pdf',
      description: 'Shop & Establishment / Gumasta registration document for Albhya Electricals Pvt Ltd.',
    },
    {
      title: 'IEC Certificate',
      file: 'IEC_ALBHYA ELECTRICAL PRIVATE LIMITED (1).pdf',
      description: 'Import Export Code (IEC) document for business and export/import compliance.',
    },
    {
      title: 'MSME Registration',
      file: 'MSME_ALBHYA ELECTRICAL PRIVATE LIMITED.pdf',
      description: 'MSME registration certificate recognizing the enterprise under MSME framework.',
    },
  ];

  return (
    <div className="certifications">
      <section className="page-header">
        <h1>Certifications</h1>
        <p className="page-subtitle">Quality Assured & Industry Recognized</p>
      </section>

      <div className="certifications-wrapper">
      <section className="certifications-content">
        <div className="cert-card">
          <div className="cert-icon-wrapper">
            <img 
              src="https://p7.hiclipart.com/preview/158/508/41/logo-international-organization-for-standardization-iso-9000-iso-13485-iso-9001.jpg" 
              alt="ISO Certification" 
              className="cert-icon-image"
            />
            <div className="cert-badge" style={{display: 'none'}}>ISO</div>
          </div>
          <h2>ISO Certification</h2>
          <p>
            Albhya Electricals Pvt Ltd is ISO certified, demonstrating our commitment to maintaining 
            high standards in quality management systems. Our ISO certification ensures that our 
            manufacturing processes, quality control, and customer service meet international standards.
          </p>
          <p>
            This certification reflects our dedication to continuous improvement and customer satisfaction, 
            ensuring that every product we manufacture adheres to the highest quality benchmarks.
          </p>
        </div>

        <div className="cert-card">
          <div className="cert-icon-wrapper">
            <img 
              src="https://static.wixstatic.com/media/f41942_84c31c591b62441f9560d122da1c4c4d~mv2.png/v1/fill/w_568,h_284,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/f41942_84c31c591b62441f9560d122da1c4c4d~mv2.png" 
              alt="BIS Certification" 
              className="cert-icon-image"
            />
            <div className="cert-badge" style={{display: 'none'}}>BIS</div>
          </div>
          <h2>BIS Certification</h2>
          <p>
            Our transformers are BIS (Bureau of Indian Standards) certified, confirming compliance 
            with Indian standards for transformer manufacturing. This certification validates that 
            our products meet the safety, performance, and quality requirements specified by BIS.
          </p>
          <p>
            BIS certification ensures that our transformers are safe, reliable, and suitable for 
            use in various applications across India, giving our customers confidence in the 
            quality of our products.
          </p>
        </div>

        <div className="cert-card">
          <div className="cert-icon-wrapper">
            <img 
              src="https://e7.pngegg.com/pngimages/725/47/png-clipart-government-of-india-ministry-of-micro-small-and-medium-enterprises-small-business-india-text-logo.png" 
              alt="MSME Registration" 
              className="cert-icon-image"
            />
            <div className="cert-badge" style={{display: 'none'}}>MSME</div>
          </div>
          <h2>MSME Registration</h2>
          <p>
            Albhya Electricals Pvt Ltd is registered as a Micro, Small, and Medium Enterprise (MSME), 
            recognizing our contribution to the manufacturing sector. This registration enables us 
            to access various government schemes and benefits designed to support MSME growth.
          </p>
          <p>
            Our MSME registration reflects our commitment to contributing to India's manufacturing 
            sector and creating employment opportunities while maintaining high standards of quality 
            and service.
          </p>
        </div>

        <div className="cert-card">
          <div className="cert-icon-wrapper">
            <img 
              src="https://cdn-prod.mybharats.in/events/17052955243640.png" 
              alt="Startup India Recognition" 
              className="cert-icon-image"
            />
            <div className="cert-badge" style={{display: 'none'}}>STARTUP</div>
          </div>
          <h2>Startup India Recognition</h2>
          <p>
            We are recognized under the Startup India initiative, highlighting our innovative approach 
            to transformer manufacturing and our commitment to technological advancement. This recognition 
            reflects our status as a forward-thinking company in the electrical manufacturing sector.
          </p>
          <p>
            Startup India recognition provides us with access to various benefits and support systems 
            that help us grow and innovate, enabling us to serve our customers better and contribute 
            to the nation's electrical infrastructure.
          </p>
        </div>
      </section>

      <section className="pdf-section" id="downloads">
        <h2 className="pdf-title">Registrations & Certifications (PDF)</h2>
        <p className="pdf-subtitle">
          Download or view official documents for verification and compliance.
        </p>

        <div className="pdf-grid">
          {pdfs.map((doc) => {
            const href = encodeURI(`/pdfs/${doc.file}`);
            return (
              <div className="pdf-card" key={doc.file}>
                <div className="pdf-card-header">
                  <div className="pdf-badge">PDF</div>
                  <div>
                    <h3 className="pdf-card-title">{doc.title}</h3>
                  </div>
                </div>
                <p className="pdf-card-desc">{doc.description}</p>
                <div className="pdf-actions">
                  <a className="pdf-btn pdf-btn-secondary" href={href} target="_blank" rel="noopener noreferrer">
                    View
                  </a>
                  <a className="pdf-btn pdf-btn-primary" href={href} download>
                    Download
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      </div>
    </div>
  );
}

export default Certifications;

