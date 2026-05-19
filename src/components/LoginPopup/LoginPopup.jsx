import React, { useState, useRef } from "react";
import "./LoginPopup.css";
import { assets } from "../../assets/assets";
import FakeLoadingScreen from "../FakeLoadingScreen/FakeLoadingScreen";

// CURSED LOGIN POPUP with moving button and fake loading
const LoginPopup = ({ setShowLogin }) => {
  const [currentState, setCurrentState] = useState("Sign up");
  const [isLoading, setIsLoading] = useState(false);
  const [buttonOffset, setButtonOffset] = useState({ x: 0, y: 0 });
  const buttonRef = useRef(null);

  // CURSED FEATURE: Make login button move when mouse gets near
  const handleMouseMove = (e) => {
    if (!buttonRef.current) return;

    const buttonRect = buttonRef.current.getBoundingClientRect();
    const buttonCenterX = buttonRect.left + buttonRect.width / 2;
    const buttonCenterY = buttonRect.top + buttonRect.height / 2;

    const distance = Math.sqrt(
      Math.pow(e.clientX - buttonCenterX, 2) + Math.pow(e.clientY - buttonCenterY, 2)
    );

    // If mouse is within 80px, move the button
    if (distance < 80) {
      const angle = Math.atan2(e.clientY - buttonCenterY, e.clientX - buttonCenterX);
      const moveX = Math.cos(angle) * 30;
      const moveY = Math.sin(angle) * 30;
      setButtonOffset({ x: moveX, y: moveY });
    } else {
      setButtonOffset({ x: 0, y: 0 });
    }
  };

  const handleLogin = () => {
    // Show fake loading screen
    setIsLoading(true);
    
    // After 2-3 seconds, login completes
    setTimeout(() => {
      setIsLoading(false);
      // Store login state in localStorage
      localStorage.setItem("userLoggedIn", "true");
      setShowLogin(false);
    }, 2500);
  };

  return (
    <div className="login-popup" onMouseMove={handleMouseMove}>
      <FakeLoadingScreen 
        isVisible={isLoading} 
        message="Verifying your emotional stability..." 
      />
      
      <form className="login-popup-container cursed-login">
        <div className="login-popup-title">
          <h2 className="cursed-title">{currentState}</h2>
          <img
            src={assets.cross_icon}
            alt="cross_icon"
            className="close-icon"
            onClick={() => setShowLogin(false)}
          />
        </div>
        <div className="login-popup-inputs cursed-inputs">
          {currentState === "Login" ? (
            <></>
          ) : (
            <input 
              type="text" 
              placeholder="Your name (we'll judge it)" 
              required 
              className="cursed-input"
            />
          )}
          <input 
            type="email" 
            placeholder="Email (for spam purposes)" 
            required 
            className="cursed-input"
          />
          <input 
            type="password" 
            placeholder="Password (we can see it)" 
            required 
            className="cursed-input"
          />
        </div>

        {/* MOVING LOGIN BUTTON - CURSED FEATURE */}
        <button
          ref={buttonRef}
          className="moving-login-btn cursed-button"
          style={{
            transform: `translate(${buttonOffset.x}px, ${buttonOffset.y}px)`,
            transition: "transform 0.1s ease-out",
          }}
          onClick={handleLogin}
          type="button"
        >
          {currentState === "Sign up" ? "Create Account" : "Login"}
        </button>

        {currentState === "Sign up" ? (
          <div className="login-popup-condition">
            <input type="checkbox" required />
            <p>By continuing, you accept our terms (we made them up)</p>
          </div>
        ) : (
          <></>
        )}

        {currentState === "Login" ? (
          <p className="cursed-toggle-text">
            Create a new account?
            <span onClick={() => setCurrentState("Sign up")}>Click here</span>
          </p>
        ) : (
          <p className="cursed-toggle-text">
            Already have an account?
            <span onClick={() => setCurrentState("Login")}>Login here</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPopup;
