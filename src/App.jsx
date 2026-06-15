import { useState, useEffect } from "react";

import { Navbar } from "./components/Navbar";
import Hero from "./components/Hero";
import Couple from "./components/Couple";
import Events from "./components/Events";
import MapSection from "./components/MapSection";
import FloatingButtons from "./components/FloatingButtons";
import Gallery from "./components/Gallery";
import WaxSeal from "./components/WaxSeal";

const BASE = "https://andersonchoi.github.io/wedding-card";

// ─── Data ────────────────────────────────────────────────────────────────────
const GALLERY_IMAGES = [
  { src: `${BASE}/images/pic2.jpeg`, alt: "Couple photo 2" },
  { src: `${BASE}/images/pic3.jpeg`, alt: "Couple photo 3" },
  { src: `${BASE}/images/pic4.jpeg`, alt: "Couple photo 4" },
  { src: `${BASE}/images/pic6.jpeg`, alt: "Couple photo 5" },
  { src: `${BASE}/images/pic7.jpeg`, alt: "Couple photo 6" },
  { src: `${BASE}/images/pic5.jpeg`, alt: "Couple photo 7" },
];

const COMMENTS = [
  {
    name: "Jiyoung Kim",
    text: "Congratulations! Wishing you a lifetime of love and happiness. You two are perfect together!",
  },
  {
    name: "Minjun Park",
    text: "So happy for you both! May your marriage be filled with laughter, adventure, and endless love.",
  },
  {
    name: "Soyeon Choi",
    text: "Congratulations on your wedding day! Wishing you joy and happiness always.",
  },
];

// ─── Comments ────────────────────────────────────────────────────────────────
function Comments() {
  return (
    <section id="comments" className="section light">
      <div className="container">
        <h2 className="section-title">Congratulations</h2>

        <div className="comments-list">
          {COMMENTS.map((c, i) => (
            <div key={i} className="comment-item">
              <p className="comment-author">{c.name}</p>
              <p className="comment-text">{c.text}</p>
            </div>
          ))}
        </div>

        <div className="comments-cta">
          <a
            href="https://github.com/AndersonChoi/wedding-card/blob/master/README.md"
            target="_blank"
            rel="noreferrer"
            className="comments-cta-btn"
          >
            Leave a Message 💌
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [showSeal, setShowSeal] = useState(true);

  const handleOpen = () => {
    setIsOpened(true);

    // keep the seal mounted briefly so the closing animation can play
    setTimeout(() => setShowSeal(false), 800);
  };

  const handlePlayMusic = () => {
    // hook this up to your audio ref / FloatingButtons music toggle
    // e.g. audioRef.current?.play();
  };

  // Lock scroll while the seal is showing
  useEffect(() => {
    document.body.style.overflow = showSeal ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [showSeal]);

  return (
    <>
      {showSeal && (
        <WaxSeal
          onOpen={handleOpen}
          onPlayMusic={handlePlayMusic}
          isOpened={isOpened}
        />
      )}

      <Hero />
      <Navbar />
      <Couple BASE={BASE} />
      <Events BASE={BASE} />
      <Gallery GALLERY_IMAGES={GALLERY_IMAGES} />
      <MapSection BASE={BASE} />
      <Comments />
      <FloatingButtons BASE={BASE} />
    </>
  );
}