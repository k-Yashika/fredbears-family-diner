import FredbearModel from "./FredbearModel"
import Nav from "./Nav"

const Hero = () => {
  return (
    <>
    <Nav />
    <section className="hero">
          <div className="hero-bg"></div>
          <div className="hero-grid-lines"></div>

          <div className="hero-content">
              <p className="hero-tag">Where Every Night is Show Night</p>
              <h1 className="hero-title glitch">Fredbear&apos;s 
                  <span>Family</span>
                  Diner</h1>
            <p className="hero-subtitle">
                Step inside. The animatronics are waiting. Pizza, prizes and performances
                unlike anything your family has experienced - or will forget.
            </p>
            <div className="hero-cta-group">
                <a className="btn-primary">Reserve a Table</a>
                <a className="btn-ghost">View Shows</a>
            </div>
          </div>

          <div className="pointer-events-none absolute right-[-8%] top-[28%] z-20 h-[50vh] w-[65vw]">
        <FredbearModel />
      </div>

          <div className="hero-mascot">
    <div className="mascot-ring"></div>
    <div className="mascot-ring"></div>
    <div className="mascot-ring"></div>
    <div className="mascot-glow"></div>
    <div className="mascot-glow-2"></div>
    
    </div>
      </section>
      <div className="ticker">
        <span className="ticker-inner">★ ANIMATRONIC SHOWTIME 6PM — 9PM ★ CHILDREN'S BIRTHDAY PACKAGES AVAILABLE ★ 
            KITCHEN CLOSES AT 10PM ★ DO NOT ENTER BACKSTAGE AREAS ★ DO NOT TAP THE GLASS ★ 
            KEEP CHILDREN WITHIN SIGHT AT ALL TIMES ★ ANIMATRONIC SHOWTIME 6PM — 9PM ★ 
            CHILDREN'S BIRTHDAY PACKAGES AVAILABLE ★ KITCHEN CLOSES AT 10PM ★ DO NOT ENTER BACKSTAGE AREAS ★ 
            DO NOT TAP THE GLASS ★ KEEP CHILDREN WITHIN SIGHT AT ALL TIMES ★ &nbsp;</span>
      </div>
      </>
  )
}

export default Hero