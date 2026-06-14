import React from 'react'

const Events = ({BASE}) => {
  return (
      <section id="events" className="section light">
        <div className="container">
          <h2 className="section-title">You're Invited</h2>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <h6 style={{ fontFamily: "'Noto Serif KR', serif", color: "#6c757d", lineHeight: 1.9 }}>
              4,015 days together — and now, forever begins!
              <br />
              <small>(11 years = 4,015 days)</small>
            </h6>
          </div>
          <div className="events-grid">
            {[
              {
                title:    "Wedding Ceremony",
                location: "Centum Science Park, 23F · Haeundae-gu, Busan",
                time:     "September 18, 2026 · 2:30 PM",
                img:      `${BASE}/images/wedding-party.jpg`,
              },
              {
                title:    "Reception Dinner",
                location: "The Party Centum, B1F · Centum Science Park",
                time:     "September 18, 2026 · 2:30 PM – 4:30 PM",
                img:      `${BASE}/images/reception.jpg`,
              },
            ].map((e) => (
              <div key={e.title} className="event-item">
                <h4>{e.title}</h4>
                <ul>
                  <li>📍 {e.location}</li>
                  <li>🗓 {e.time}</li>
                </ul>
                <img src={e.img} alt={e.title} />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
}

export default Events