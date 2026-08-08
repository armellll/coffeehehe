import { FaMapMarkerAlt, FaPhone, FaFacebookF } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-brand">
          <h2>My Coffee Shop</h2>
          <p>Fresh coffee. Fresh moments.</p>
        </div>

        <div className="footer-info">

          <div className="footer-item">
            <a href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer" className="footer-link">
              <FaMapMarkerAlt />
              <span>Your Address Here</span>
            </a>
          </div>

          <div className="footer-item">
            <a href="tel:+1234567890" className="footer-link">
                <FaPhone />
                <span>Your Phone Number</span>
            </a>
            
          </div>

          <div className="footer-item">
            <a href="https://www.facebook.com/yourpage" target="_blank" rel="noopener noreferrer" className="footer-link">
            <FaFacebookF />
            <span>Facebook</span>
            </a>
          </div>

        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 My Coffee Shop. All rights reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;