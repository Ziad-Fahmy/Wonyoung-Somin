import React from 'react'

const Hero = () => {
    return (
    <section id="home" className="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1 className="hero-title">Wonyoung &amp; Somin</h1>
        <p className="hero-subtitle">| WE ARE GETTING MARRIED |</p>
        <p className="hero-date">
          <strong style={{ fontSize: "1.3em" }}>2026. 09. 18. SAT PM 02:30</strong>
          <br />
          Centum Science Park Sky Hall, 23F · Haeundae-gu, Busan
        </p>
        <button
          className="hero-btn"
          onClick={() => document.getElementById("couple")?.scrollIntoView({ behavior: "smooth" })}
        >
          Our Story
        </button>
      </div>
      <div className="scroll-hint">↓</div>
    </section>
  );
}

export default Hero