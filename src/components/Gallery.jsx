import { useState } from "react";
import galleryData from "../data/galleryData.json";
import "../css/gallery.css";

function Gallery() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState({ open: false, src: "", title: "" });
  const [hearts, setHearts] = useState({});

  const categories = ["All", "Technical", "Cultural", "Sports", "Academic"];
  const years = ["2022-23", "2023-24"];

  const filteredImages = galleryData.filter(img => {
    if (filter === "All") return true;
    return img.category === filter || img.year === filter;
  });

  const openLightbox = (img) => {
    setLightbox({ open: true, src: img.src, title: img.title });
  };

  const closeLightbox = () => {
    setLightbox({ open: false, src: "", title: "" });
  };

  const toggleHeart = (id) => {
    setHearts(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <div className="gallery-header">Gallery</div>

      <div className="gallery-wrapper container">
        <div className="filters mb-4">
          <select
            onChange={e => setFilter(e.target.value)}
            className="form-select w-auto mx-auto"
          >
            <option value="All" hidden>All Categories & Years</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
            {years.map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>

        <div className="gallery-grid">
          {filteredImages.length > 0 ? (
            filteredImages.map(img => (
              <div key={img.id} className="gallery-card">
                <div className="gallery-img-wrapper">
                  <img
                    src={img.src}
                    alt={img.title}
                    className="gallery-img"
                    onClick={() => openLightbox(img)}
                  />
                  <span
                    className={`heart-icon ${hearts[img.id] ? "active" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleHeart(img.id);
                    }}
                  >
                  </span>
                </div>
                <div className="gallery-info">
                  <h5>{img.title}</h5>
                  <p>{img.description}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center">No images found.</p>
          )}
        </div>
      </div>

      {lightbox.open && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.title} />
            <p className="lightbox-title">{lightbox.title}</p>
            <span className="lightbox-close" onClick={closeLightbox}>&times;</span>
          </div>
        </div>
      )}
    </>
  );
}

export default Gallery;
