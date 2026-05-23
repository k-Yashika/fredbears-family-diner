const Features = () => {
  return (
    <section className="section">
      <div>
        <p className="section-label">Why Visit</p>
        <h1 className="section-title">More Than Just Dinner</h1>
      </div>
      
      <div className="features-grid">
        <div className="feature-card">
          <span className="feature-num">01</span>
          <span className="feature-icon">🎭</span>
          <h3 className="feature-title">Live Performances</h3>
          <p className="feature-desc">Fredbear and his band take the stage every evening, perfoming
            original songs from their extensive catalog. No two shows are ever the same.
          </p>
        </div>

        <div className="feature-card">
          <span className="feature-num">02</span>
          <span className="feature-icon">🍕</span>
          <h3 className="feature-title">Famous Pizza</h3>
          <p className="feature-desc">Our signature deep-dish recipe, unchanged since 1983. made fresh
            to order in our original kitchen. Delivery not available. Come in person.
          </p>
        </div>

        <div className="feature-card">
          <span className="feature-num">03</span>
          <span className="feature-icon">🎪</span>
          <h3 className="feature-title">Famous Pizza</h3>
          <p className="feature-desc">Our signature deep-dish recipe, unchanged since 1983. made fresh
            to order in our original kitchen. Delivery not available. Come in person.
          </p>
        </div>

        <div className="feature-card">
          <span className="feature-num">04</span>
          <span className="feature-icon">🕹️</span>
          <h3 className="feature-title">Arcade Hall</h3>
          <p className="feature-desc">Over 40 classic arcade machines. Win tickets. Redeem prizes. 
            Lose track of time. Our arcade hall is open until the last guest leaves.
          </p>
        </div>

        <div className="feature-card">
          <span className="feature-num">05</span>
          <span className="feature-icon">🎶</span>
          <h3 className="feature-title">The Band</h3>
          <p className="feature-desc">Fredbear leads a cast of lovable characters through nightly performances. 
            Children are encouraged to sing along. Management cannot be held responsible.
          </p>
        </div>

        <div className="feature-card">
          <span className="feature-num">06</span>
          <span className="feature-icon">📸</span>
          <h3 className="feature-title">Photo Ops</h3>
          <p className="feature-desc">Capture memories with Fredbear between shows — available at select hours. 
            Please follow all posted guidelines. Staff will intervene if necessary.
          </p>
        </div>
      </div>
    </section>
    
  )
}

export default Features