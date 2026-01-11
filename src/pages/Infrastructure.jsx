import './Infrastructure.css';

function Infrastructure() {
  // Exclude i2.jpg (row 1, col 2) and i9.jpg (row 3, col 3)
  const excludeIndices = [1, 8]; // 0-indexed: 1 = i2, 8 = i9
  const infrastructureImages = Array.from({ length: 15 }, (_, idx) => ({
    src: `/images/infrastructure/i${idx + 1}.jpg`,
    alt: `Infrastructure image ${idx + 1}`,
  })).filter((_, idx) => !excludeIndices.includes(idx));

  return (
    <div className="infrastructure">
      <section className="page-header">
        <h1>Infrastructure & Manufacturing</h1>
        <p className="page-subtitle">State-of-the-Art Manufacturing Facilities</p>
      </section>

      <section className="infrastructure-content">
        <div className="gallery-section">
          <h2>🏭 Factory & Site Gallery</h2>
          <div className="infra-gallery" aria-label="Infrastructure gallery">
            {infrastructureImages.map((img) => (
              <figure className="infra-tile" key={img.src}>
                <img className="infra-image" src={img.src} alt={img.alt} loading="lazy" />
              </figure>
            ))}
          </div>
        </div>

        <div className="content-section">
          <h2>Manufacturing Setup</h2>
          <p>
            Our manufacturing facility is equipped with modern machinery and advanced production 
            lines designed to produce high-quality transformers efficiently. We maintain strict 
            quality control at every stage of production, from raw material inspection to final testing.
          </p>
          <p>
            Our production capabilities include:
          </p>
          <ul className="feature-list">
            <li>Automated winding machines for precision coil manufacturing</li>
            <li>Advanced core cutting and stacking equipment</li>
            <li>Vacuum impregnation systems for enhanced insulation</li>
            <li>Automated tank fabrication and welding facilities</li>
            <li>Paint and finishing systems for corrosion protection</li>
          </ul>
        </div>

        <div className="content-section">
          <h2>Testing Facilities</h2>
          <p>
            Quality assurance is paramount in our operations. Our comprehensive testing laboratory 
            is equipped with state-of-the-art testing equipment to ensure every transformer meets 
            the highest standards of performance and reliability.
          </p>
          <p>
            Our testing capabilities include:
          </p>
          <ul className="feature-list">
            <li>Transformer test set for routine and type tests</li>
            <li>Partial discharge measurement system</li>
            <li>Temperature rise test facility</li>
            <li>Short circuit test capability</li>
            <li>Oil testing laboratory</li>
            <li>Dielectric strength testing equipment</li>
          </ul>
          <p>
            All tests are conducted in accordance with relevant IS/IEC standards, and comprehensive 
            test reports are provided with every transformer. Our quality assurance team ensures 
            that only products meeting our stringent quality criteria are dispatched to customers.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Infrastructure;

