import React, { useEffect, useRef, useState } from "react";

const FloatingButtons = ({ BASE }) => {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const handleFirstClick = () => {
      if (!audioRef.current) return;

      audioRef.current.play().then(() => {
        setPlaying(true);
      }).catch(() => { });

      document.removeEventListener("click", handleFirstClick);
    };

    document.addEventListener("click", handleFirstClick);

    return () => document.removeEventListener("click", handleFirstClick);
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play();
      setPlaying(true);
    }
  };

  return (
    <>
      <audio ref={audioRef} loop>
        <source src={`${BASE}/mus.mp3`} type="audio/mpeg" />
      </audio>

      <button className="fab-music" onClick={toggleAudio}>
        {playing ? "⏸" : "♪"}
      </button>

      <button
        className="fab-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
    </>
  );
};

export default FloatingButtons;