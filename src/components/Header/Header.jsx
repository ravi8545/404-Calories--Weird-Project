import React from "react";
import "./Header.css";

// CURSED HEADER - Food delivery but emotionally damaging
const Header = () => {
  return (
    <header className="cursed-header">
      <div className="header-contents">
        <h2 className="cursed-title">🍕 404 Calories - Deliver If You Dare 💀</h2>
        <p className="cursed-subtitle">
          Choose from our questionable menu featuring dishes that judge your life choices. 
          Our mission is to deliver food and crushing anxiety, one order at a time.
        </p>
        <a href="#explore-menu">
          <button className="cursed-button">🔥 Explore Culinary Chaos 🔥</button>
        </a>
      </div>
    </header>
  );
};

export default Header;
