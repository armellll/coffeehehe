import cafeGallery from "./assets/gallery/cafeGallery.jpg";
import cafeGallery2 from "./assets/gallery/cafeGallery2.jpg";
import cafeGallery3 from "./assets/gallery/cafeGallery3.jpg";
import cafeGallery4 from "./assets/gallery/cafeGallery4.jpg";

function Gallery() {
  return (
    <section className="gallery">
      <div className="gallery-header">
        <p className="gallery-subtitle">OUR SPACE</p>
        <h2>Moments at My Coffee Shop</h2>
        <p>
          A cozy place to enjoy great coffee, good food, and memorable moments.
        </p>
      </div>

      <div className="gallery-grid">
        <img src={cafeGallery} alt="My Coffee Shop interior" />
        <img src={cafeGallery2} alt="Coffee served at My Coffee Shop" />
        <img src={cafeGallery3} alt="Cafe food and pastries" />
        <img src={cafeGallery4} alt="My Coffee Shop atmosphere" />
        <img src={cafeGallery3} alt="Cafe food and pastries" />
        <img src={cafeGallery4} alt="My Coffee Shop atmosphere" />
      </div>
    </section>
  );
}

export default Gallery;