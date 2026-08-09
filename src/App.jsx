import { useState } from "react";
import './App.css';
import { FaStar, FaCoffee, FaMapMarkerAlt } from "react-icons/fa";
import Gallery from './Gallery';
import Menu from "./Menu";
import Footer from "./Footer";
import WhyVisitUs from "./WhyVisitUs";
import About from "./About";

function App() {
  const [showMenu, setShowMenu] = useState(false);


  return (
    <>
    <div className="app">
      <div className="overlay">
        <h1>Cherub Cafe</h1>
        <p>Fresh coffee. Fresh moments.</p>

        <div className="buttons">
          <button className="primary-btn" onClick={() => setShowMenu(true)}>View Menu</button>
          <button className="secondary-btn" href="tel: +639985458598">
            Call
          </button>
        </div>

        <div className="info">
          <div className="info-item">
            <FaStar className="icon" />
            <span>Customer Favorite</span>
          </div>

          <div className="info-item">
            <FaCoffee className="icon" />
            <span>Premium Coffee</span>
          </div>

          <div className="info-item">
            <FaMapMarkerAlt className="icon" />
            <span>Open Daily</span>
          </div>
        </div>
          <div className="advertisement">
          <h2>☕ Start Your Day Right</h2>

          <p>
            Enjoy handcrafted coffee and freshly baked pastries
            made with premium ingredients in a warm, cozy atmosphere.
          </p>

          <a
          href="https://maps.app.goo.gl/Hk9jCq86iC8NbU6r7"
          target="_blank"
          rel="noopener noreferrer"
          className="discover-btn"
          >
            Come Visit
          </a>
        </div>
      </div>
    </div>

    <Gallery />
    <WhyVisitUs />
    <About />
    {showMenu && (
        <Menu onClose={() => setShowMenu(false)} />
      )}
    <Footer />
    </>
  );
}

export default App;