
import cafeAbout from "./assets/cafe5.jpg";

function About() {
  return (
    <section className="about">
      <div className="about-container">

        <div className="about-image">
          <img src={cafeAbout} alt="Cherub Cafe" />
        </div>

        <div className="about-content">
          <div className="about-subtitle">
            GET TO KNOW US
          </div>

          <h2>A Little About Our Coffee Shop</h2>

          <p>
            Sample Cafe is a cozy place where good coffee, delicious food,
            and meaningful moments come together.
          </p>

          <p>
            Whether you're catching up with friends, taking a break from the
            day, or simply looking for a comfortable place to enjoy your
            favorite drink, we're happy to have you here.
          </p>

          <div className="about-buttons">
            <a
              href="https://www.foodpanda.ph/"
              target="_blank"
              rel="noopener noreferrer"
              className="about-btn"
            >
              Order Online
            </a>

            <a
              href="https://www.google.com/maps/@14.5485327,121.2059122,11.25z?entry=ttu&g_ep=EgoyMDI2MDgxMC4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="about-btn about-location-btn"
            >
              Find Us
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;

