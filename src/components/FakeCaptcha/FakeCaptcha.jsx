import React, { useState } from "react";
import "./FakeCaptcha.css";

// CURSED FEATURE: Fake CAPTCHA that literally accepts any selection
// Purpose: Confuse user into thinking they need to select "happiness"
// But any selection works because it's all fake
const FakeCaptcha = ({ onComplete }) => {
  const [selected, setSelected] = useState([]);

  const handleImageClick = (index) => {
    setSelected((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const handleVerify = () => {
    // It doesn't matter what they select - it always works!
    // This is the chaos of it all
    onComplete();
  };

  return (
    <div className="fake-captcha-overlay">
      <div className="fake-captcha-container">
        <h3>🤖 Prove you're not a robot (but we don't really care)</h3>
        <p className="captcha-instruction">Select all images that contain <span className="happiness-text">HAPPINESS</span></p>

        <div className="captcha-images">
          {[
            "🍔",
            "☔",
            "🪦",
            "🎂",
            "⚙️",
            "🎪",
            "💀",
            "🎸",
            "😢",
            "🚀",
          ].map((emoji, index) => (
            <button
              key={index}
              className={`captcha-image ${selected.includes(index) ? "selected" : ""}`}
              onClick={() => handleImageClick(index)}
            >
              {emoji}
            </button>
          ))}
        </div>

        <p className="captcha-subtext">(*spoiler: every image contains happiness if you believe hard enough)</p>

        <button 
          className="captcha-verify-btn" 
          onClick={handleVerify}
        >
          ✓ Verify
        </button>
      </div>
    </div>
  );
};

export default FakeCaptcha;
