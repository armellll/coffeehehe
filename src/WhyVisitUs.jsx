
import { FaCoffee, FaHeart, FaUtensils } from "react-icons/fa";

function WhyVisitUs() {
  return (
    <section className="why-visit">
      <div className="why-visit-header">
        <div className="why-visit-subtitle">THE CHERUB EXPERIENCE</div>

        <h2>Why Visit Us?</h2>

        <p>
          More than just coffee — it's a place to slow down, enjoy good food,
          and make memorable moments.
        </p>
      </div>

      <div className="why-visit-grid">
        <div className="why-visit-card">
          <div className="why-icon">
            <FaCoffee />
          </div>

          <h3>Premium Coffee</h3>

          <p>
            Enjoy carefully prepared coffee made to give you the perfect cup
            every time.
          </p>
        </div>

        <div className="why-visit-card">
          <div className="why-icon">
            <FaUtensils />
          </div>

          <h3>Fresh & Delicious</h3>

          <p>
            Pair your favorite coffee with delicious food and freshly baked
            treats.
          </p>
        </div>

        <div className="why-visit-card">
          <div className="why-icon">
            <FaHeart />
          </div>

          <h3>Cozy Atmosphere</h3>

          <p>
            Take a break, catch up with friends, or simply enjoy a relaxing
            moment at Cherub Cafe.
          </p>
        </div>
      </div>
    </section>
  );
}

export default WhyVisitUs;
