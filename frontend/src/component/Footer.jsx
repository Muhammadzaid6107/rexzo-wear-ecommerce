import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faFacebook, 
  faInstagram, 
  faTwitter, 
  faPinterest,
  faYoutube 
} from "@fortawesome/free-brands-svg-icons";
import { 
  faEnvelope, 
  faPhone, 
  faLocationDot,
  faCreditCard,
  faTruck,
  faRotateLeft,
  faShield
} from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Newsletter Section */}
      <div className="footer-newsletter">
        <div className="newsletter-content">
          <h3>Join the RexzoWear Family</h3>
          <p>Subscribe to get special offers, free giveaways, and exclusive deals.</p>
          <form className="newsletter-form">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="newsletter-input"
              required
            />
            <button type="submit" className="newsletter-btn">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="footer-container">
          {/* Brand Column */}
          <div className="footer-col brand-col">
            <h4 className="footer-title">RexzoWear</h4>
            <p className="footer-description">
              Premium streetwear for the modern generation. Quality meets style in every stitch.
            </p>
            <div className="footer-social">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <FontAwesomeIcon icon={faFacebook} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <FontAwesomeIcon icon={faInstagram} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <FontAwesomeIcon icon={faTwitter} />
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <FontAwesomeIcon icon={faPinterest} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <FontAwesomeIcon icon={faYoutube} />
              </a>
            </div>
          </div>

        
    

          {/* Contact Info */}
          <div className="footer-col">
            <h4 className="footer-title">Get in Touch</h4>
            <ul className="footer-contact">
              <li>
                <FontAwesomeIcon icon={faLocationDot} className="contact-icon" />
                <span>123 Fashion Street, NY 10001</span>
              </li>
              <li>
                <FontAwesomeIcon icon={faPhone} className="contact-icon" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li>
                <FontAwesomeIcon icon={faEnvelope} className="contact-icon" />
                <span>support@rexzowear.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Features Bar */}
        <div className="footer-features">
          <div className="features-container">
            <div className="feature-item">
              <FontAwesomeIcon icon={faTruck} className="feature-icon" />
              <div className="feature-text">
                <h5>Free Shipping</h5>
                <p>On orders over $50</p>
              </div>
            </div>
            <div className="feature-item">
              <FontAwesomeIcon icon={faRotateLeft} className="feature-icon" />
              <div className="feature-text">
                <h5>Easy Returns</h5>
                <p>30-day return policy</p>
              </div>
            </div>
            <div className="feature-item">
              <FontAwesomeIcon icon={faShield} className="feature-icon" />
              <div className="feature-text">
                <h5>Secure Payment</h5>
                <p>100% secure transactions</p>
              </div>
            </div>
            <div className="feature-item">
              <FontAwesomeIcon icon={faCreditCard} className="feature-icon" />
              <div className="feature-text">
                <h5>Multiple Payments</h5>
                <p>CASH ON DELEVERY</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <div className="bottom-container">
            <div className="copyright">
              &copy; {currentYear} RexzoWear. All rights reserved.
            </div>
            
            <div className="footer-legal">
              <a href="/privacy">Privacy Policy</a>
              <span className="separator">|</span>
              <a href="/terms">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;