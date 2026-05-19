import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";
import { useNavigate } from "react-router-dom";

// CURSED FOOTER - Where the app cries about your food choices
const Footer = () => {
  const navigate = useNavigate();
  return (
    <footer id="footer" className="cursed-footer">
      <div className="footer-content cursed-footer-content">
        <div className="footer-content-left cursed-footer-section">
          <img src={assets.logo} alt="logo" style={{"height":"100px", "width":"100px", "background-color":"red", "border-radius":"70%"}} className="cursed-footer-logo" />
          <p className="cursed-footer-text">
            🍕 404 Calories - Where we deliver food and emotional damage, one order at a time. 
            We don't just feed you, we judge you. Our mission is to make your wallet cry and your taste buds question your life choices.
          </p>
          <div className="footer-social-icons cursed-social">
            <a href="https://www.facebook.com" title="Facebook">
              <img src={assets.facebook_icon} alt="facebook" />
            </a>
            <a href="https://www.twitter.com" title="Twitter">
              <img src={assets.twitter_icon} alt="twitter" />
            </a>
            <a href="https://www.linkedin.com" title="LinkedIn">
              <img src={assets.linkedin_icon} alt="linkedin" />
            </a>
          </div>
        </div>
        <div className="footer-content-center cursed-footer-section">
          <h2 className="cursed-footer-heading">🎪 COMPANY 🎪</h2>
          <ul>
            <li onClick={() => navigate("/")} className="cursed-footer-link">Home</li>
            <li className="cursed-footer-link">About Our Chaos</li>
            <li className="cursed-footer-link">Lightning Delivery</li>
            <li className="cursed-footer-link">Scaring Your Privacy</li>
          </ul>
        </div>
        <div className="footer-content-right cursed-footer-section">
          <h2 className="cursed-footer-heading">📞 CURSE US 📞</h2>
          <ul>
            <li>+91 ..xyz..?</li>
            <li>neversupport@404calories.com</li>
            <li>Customer support is emotionally unavailable.</li>
          </ul>
        </div>
      </div>
      <hr className="cursed-footer-hr" />
      <p className="footer-copyright cursed-copyright">🍕 Copyright 2026 © 404 Calories - All rights to emotionally damage you reserved. 💀</p>
    </footer>
  );
};

export default Footer;
