import React, { useEffect, useState } from "react";
import "./FakeLoadingScreen.css";

// CURSED FEATURE: Fake loading screen that appears after actions
// This is intentionally annoying but does nothing productive
const FakeLoadingScreen = ({ isVisible, message = "Processing your regrets..." }) => {
  const [dots, setDots] = useState("");

  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 300);

    return () => clearInterval(interval);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fake-loading-overlay">
      <div className="fake-loading-container">
        <div className="weird-spinner"></div>
        <p className="loading-message">{message}</p>
        <p className="loading-dots">{dots}</p>
        <p className="loading-subtext">This is definitely not fake</p>
      </div>
    </div>
  );
};

export default FakeLoadingScreen;
