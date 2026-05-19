import React from "react";
import "./AppDownload.css";
import { assets } from "../../assets/assets";

// CURSED APP DOWNLOAD - Download our emotional damage on mobile too!
const AppDownload = () => {
  return (
    <div className="app-download cursed-app-download" id="app-download">
      <p className="cursed-app-text">
        Download Our Cursed App <br />
        🍕 404 Calories.exe (Coming Never) 💀
      </p>
      <p className="cursed-app-subtext">
        ⚠️ WARNING: Not available on any app store (for legal reasons)
      </p>
      <div className="app-download-platforms cursed-platforms">
        <img 
          src={assets.play_store} 
          alt="play_store"
          className="cursed-platform-btn"
          title="Unavailable (as intended)" 
        />
        <img 
          src={assets.app_store} 
          alt="app_store"
          className="cursed-platform-btn"
          title="Unavailable (as intended)" 
        />
      </div>
    </div>
  );
};

export default AppDownload;
