import React, { useState } from 'react'

const Gallery = ({GALLERY_IMAGES}) => {
   const [lightbox, setLightbox] = useState(null);
   
    return (
      <section id="gallery" className="section">
        <div className="container">
          <h2 className="section-title">Photo Gallery</h2>
          <div className="gallery-grid">
            {GALLERY_IMAGES.map((img, i) => (
              <div
                key={i}
                className="gallery-item"
                onClick={() => setLightbox(img)}
              >
                <img src={img.src} alt={img.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
  
        {lightbox && (
          <div className="lightbox-backdrop" onClick={() => setLightbox(null)}>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              onClick={(e) => e.stopPropagation()}
            />
            <button className="lightbox-close" onClick={() => setLightbox(null)}>
              ×
            </button>
          </div>
        )}
      </section>
    );
  }

export default Gallery