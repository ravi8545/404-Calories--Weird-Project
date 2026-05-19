import React, { useEffect, useState } from "react";
import "./FakeAds.css";
import { fakeAds } from "../../utils/uselessPopups";

// CURSED FEATURE: Random fake ads that appear around the page
// These are ridiculous and have no real purpose
const FakeAds = () => {
  const [ads, setAds] = useState([]);

  useEffect(() => {
    // Add a random ad every few seconds
    const interval = setInterval(() => {
      const newAd = {
        id: Date.now(),
        text: fakeAds[Math.floor(Math.random() * fakeAds.length)],
        position: Math.floor(Math.random() * 4),
      };
      setAds((prev) => [...prev, newAd]);

      // Remove ad after 5 seconds
      setTimeout(() => {
        setAds((prev) => prev.filter((ad) => ad.id !== newAd.id));
      }, 5000);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {ads.map((ad) => (
        <div 
          key={ad.id} 
          className={`fake-ad fake-ad-position-${ad.position}`}
        >
          <div className="ad-content">
            <span className="ad-label">AD</span>
            <p>{ad.text}</p>
          </div>
        </div>
      ))}
    </>
  );
};

export default FakeAds;
