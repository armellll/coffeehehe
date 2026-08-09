
import cafeAbout from "./assets/gallery/cherub2.jpg";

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

          <h2>A Little About Cherub Cafe</h2>

          <p>
            Cherub Cafe is a cozy place where good coffee, delicious food,
            and meaningful moments come together.
          </p>

          <p>
            Whether you're catching up with friends, taking a break from the
            day, or simply looking for a comfortable place to enjoy your
            favorite drink, we're happy to have you here.
          </p>

          <a
            href="https://maps.app.goo.gl/Hk9jCq86iC8NbU6r7"
            target="_blank"
            rel="noopener noreferrer"
            className="about-btn"
          >
            Visit Cherub Cafe
          </a>
        </div>

      </div>
    </section>
  );
}

export default About;

