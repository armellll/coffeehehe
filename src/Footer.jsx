import { FaMapMarkerAlt, FaPhone, FaFacebookF } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-brand">
          <h2>Sample Cafe</h2>
          <p>Fresh coffee. Fresh moments.</p>
        </div>

        <div className="footer-info">

          <div className="footer-item">
            <a href="https://maps.app.goo.gl/Hk9jCq86iC8NbU6r7" target="_blank" rel="noopener noreferrer" className="footer-link">
              <FaMapMarkerAlt />
              <span>Sample Address</span>
            </a>
          </div>

          <div className="footer-item">
            <a href="tel:+639985458598" className="footer-link">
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
        <p>Demo Website</p>
      </div>

    </footer>
  );
}

export default Footer;