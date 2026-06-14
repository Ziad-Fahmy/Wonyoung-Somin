import React from 'react'

const MapSection = ({BASE}) => {
      return (
    <section id="map" className="section">
      <div className="container">
        <h2 className="section-title">Getting Here</h2>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <h5 style={{ fontFamily: "'Noto Serif KR', serif", marginBottom: 6 }}>
            Centum Science Park Wedding Hall · 23F Sky Hall
          </h5>
          <h6 style={{ fontFamily: "'Noto Serif KR', serif", color: "#6c757d" }}>
            (79 Centum Jungang-ro, Haeundae-gu, Busan)
          </h6>
        </div>

        <div className="map-icons">
          {[
            { href: "http://naver.me/5pTy3HCa",        img: `${BASE}/images/map/naver-map.png`,  alt: "Naver Map"  },
            { href: "http://dmaps.kr/2bms8",            img: `${BASE}/images/map/kakao-map.png`,  alt: "Kakao Map"  },
            { href: "https://maps.app.goo.gl/jfDxw",   img: `${BASE}/images/map/google-map.png`, alt: "Google Map" },
          ].map((m) => (
            <a key={m.alt} href={m.href} target="_blank" rel="noreferrer" className="map-icon-link">
              <img src={m.img} alt={m.alt} />
            </a>
          ))}
        </div>

        <p className="map-shuttle">
          🚌 Shuttle bus — departs every 15 minutes from Centum City Station Exit 4
        </p>

        <div className="map-embed">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3261.297439052569!2d129.1238775160104!3d35.1741384652207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x356892c2513ecf5d%3A0x7d362ece2091e2f8!2z7IS87YWA7IKs7J207Ja47Iqk7YyM7YGsIOy7qOuypOyFmO2ZgA!5e0!3m2!1sko!2skr!4v1554092125630!5m2!1sko!2skr"
            allowFullScreen
            loading="lazy"
            title="Wedding venue map"
          />
        </div>
      </div>
    </section>
  );
}

export default MapSection