import cafeGallery from "./assets/gallery/cherub.jpg";
import cafeGallery2 from "./assets/gallery/cherub2.jpg";
import cafeGallery3 from "./assets/gallery/cherub3.jpg";
import cafeGallery4 from "./assets/gallery/cherub4.jpg";

import { useState } from "react";

function Gallery() {

  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    cafeGallery,
    cafeGallery2,
    cafeGallery3,
    cafeGallery4,
  ];


  return (
    <>
    <section className="gallery">
      <div className="gallery-header">
        <p className="gallery-subtitle">OUR SPACE</p>
        <h2>Moments at Cherub Cafe</h2>
        <p>
          A cozy place to enjoy great coffee, good food, and memorable moments.
        </p>
      </div>

      <div className="gallery-grid">
          {images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Cherub Cafe ${index + 1}`}
              onClick={() => setSelectedImage(image)}
            />
          ))}
        </div>
    </section>

    {selectedImage && (
        <div
          className="image-modal"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="image-close"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>

          <img
            src={selectedImage}
            alt="Expanded Cherub Cafe"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}

export default Gallery;