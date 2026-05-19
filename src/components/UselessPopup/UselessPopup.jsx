import React from "react";
import "./UselessPopup.css";

// CURSED FEATURE: Random useless popups that interrupt the user
// Purpose: Maximum frustration with tiny close button
const UselessPopup = ({ message, onClose }) => {
  return (
    <div className="useless-popup-overlay" onClick={onClose}>
      <div 
        className="useless-popup-container" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Intentionally TINY close button */}
        <button className="tiny-close-btn" onClick={onClose}>
          ×
        </button>

        <div className="popup-emoji">
          {["🍕", "🍔", "🌮", "🍜", "🥗", "🍱", "🌯", "🍛"][
            Math.floor(Math.random() * 8)
          ]}
        </div>

        <p className="popup-message">{message}</p>

        <div className="popup-buttons">
          <button className="popup-btn-yes" onClick={onClose}>
            Yes
          </button>
          <button className="popup-btn-maybe" onClick={onClose}>
            Maybe?
          </button>
          <button className="popup-btn-no" onClick={onClose}>
            OK
          </button>
        </div>

        {/* Random tilted text for extra chaos */}
        <p className="popup-footer">System Message #42</p>
      </div>
    </div>
  );
};

export default UselessPopup;
