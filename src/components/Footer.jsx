import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company */}

        <div className="footer-section">
          <h2 className="footer-logo">🏨 StayNest</h2>

          <p>
            Discover the world's best hotels with
            affordable prices, verified ratings,
            and unforgettable experiences.
          </p>
        </div>

        {/* Quick Links */}

        <div className="footer-section">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>

          <Link to="/">Hotels</Link>

          <Link to="/wishlist">Wishlist</Link>
        </div>

        {/* Contact */}

        <div className="footer-section">
          <h3>Contact</h3>

          <p>📍 New Delhi, India</p>

          <p>📞 +91 9876543210</p>

          <p>✉ support@staynest.com</p>
        </div>

        {/* Social */}

        <div className="footer-section">
          {/* <h3>Follow Us</h3> */}

          <div className="social-icons">
            
          </div>
        </div>

      </div>

      <hr />

      <div className="copyright">
        © 2026 StayNest. All Rights Reserved.
      </div>

    </footer>
  );
}