import React from 'react'

const Couple = ({BASE}) => {
  return (
    <section id="couple" className="section">
      <div className="container">
        <h2 className="section-title">Bride &amp; Groom</h2>
        <div className="couple-grid">
          {[
            { name: "Somin Lee",      role: "The Bride", img: `${BASE}/images/pic8.jpeg` },
            { name: "Wonyoung Choi",  role: "The Groom", img: `${BASE}/images/pic9.jpeg` },
          ].map((p) => (
            <div key={p.name} className="couple-member">
              <h3>{p.name}</h3>
              <p>{p.role}</p>
              <img src={p.img} alt={p.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Couple