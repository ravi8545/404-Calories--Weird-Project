import React, { useContext, useState } from "react";
import { StoreContext } from "../../context/StoreContext";
import "./PlaceOrder.css";
import { deliveryFee } from "../Cart/Cart";
import { useNavigate } from "react-router-dom";
import FakeCaptcha from "../../components/FakeCaptcha/FakeCaptcha";
import FakeLoadingScreen from "../../components/FakeLoadingScreen/FakeLoadingScreen";
import UselessPopup from "../../components/UselessPopup/UselessPopup";

// CURSED FEATURE: Multiple confirmation screens before checkout
const PlaceOrder = () => {
  const { getTotalCartAmount } = useContext(StoreContext);
  const navigate = useNavigate();
  
  // CURSED STATE MANAGEMENT for multiple confirmations
  const [confirmationLevel, setConfirmationLevel] = useState(0);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  // Funny confirmation messages
  const confirmationMessages = [
    "Are you sure?",
    "Really sure?",
    "Have you considered the consequences?",
    "Financially stable enough?",
    "Did you eat something first?",
    "Your wallet is screaming. Continue?",
  ];

  const handleCheckoutClick = () => {
    if (confirmationLevel < confirmationMessages.length) {
      setConfirmationLevel(confirmationLevel + 1);
    } else {
      // Show CAPTCHA as final obstacle
      setShowCaptcha(true);
    }
  };

  const handleCaptchaComplete = () => {
    setShowCaptcha(false);
    // Show fake loading
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      setShowSuccessPopup(true);
    }, 3000);
  };

  const handleFinalSuccess = () => {
    setShowSuccessPopup(false);
    // Complete order and navigate back
    setTimeout(() => {
      alert("🎉 Order placed! (Emotionally Damaging) 🎉");
      navigate("/");
    }, 500);
  };

  return (
    <>
      {/* CURSED COMPONENTS */}
      {showCaptcha && <FakeCaptcha onComplete={handleCaptchaComplete} />}
      <FakeLoadingScreen isVisible={isLoading} message="Processing your despair..." />

      {showSuccessPopup && (
        <UselessPopup
          message="🎉 Your order has been placed! Thank you for your emotional damage. 🎉"
          onClose={handleFinalSuccess}
        />
      )}

      {confirmationLevel > 0 && confirmationLevel <= confirmationMessages.length && (
        <UselessPopup
          message={confirmationMessages[confirmationLevel - 1]}
          onClose={() => {
            if (confirmationLevel < confirmationMessages.length) {
              handleCheckoutClick();
            }
          }}
        />
      )}

      <button className="GoBack cursed-back-btn" onClick={() => navigate("/cart")}>
        ⬅️ Back to Cart
      </button>

      <form className="place-order cursed-order-form">
        <div className="place-order-left cursed-order-left">
          <h2 className="title cursed-form-title">🚚 Delivery Information (We'll find you)</h2>
          <div className="multi-fields">
            <input 
              type="text" 
              placeholder="First Name" 
              className="cursed-input"
              required
            />
            <input 
              type="text" 
              placeholder="Last Name" 
              className="cursed-input"
              required
            />
          </div>
          <input 
            type="email" 
            placeholder="Email (We know where you live)" 
            className="cursed-input"
            required
          />
          <input 
            type="text" 
            placeholder="Street" 
            className="cursed-input"
            required
          />
          <div className="multi-fields">
            <input 
              type="text" 
              placeholder="City" 
              className="cursed-input"
              required
            />
            <input 
              type="text" 
              placeholder="State" 
              className="cursed-input"
              required
            />
          </div>
          <div className="multi-fields">
            <input 
              type="number" 
              placeholder="Zip Code" 
              className="cursed-input"
              required
            />
            <input 
              type="text" 
              placeholder="Country" 
              className="cursed-input"
              required
            />
          </div>
          <input 
            type="number" 
            placeholder="Phone" 
            className="cursed-input"
            required
          />
        </div>

        <div className="place-order-right cursed-order-right">
          <div className="cart-total cursed-cart-total">
            <h2 className="title cursed-form-title">💰 Final Damage Total</h2>
            <div>
              <div className="cart-total-details">
                <p>Subtotal (Your Regret)</p>
                <p className="price-text">${getTotalCartAmount()}</p>
              </div>
              <hr className="cursed-hr" />
              <div className="cart-total-details">
                <p>Delivery Fee (Shipping Your Shame)</p>
                <p className="price-text">${getTotalCartAmount() === 0 ? 0 : deliveryFee}</p>
              </div>
              <hr className="cursed-hr" />
              <div className="cart-total-details">
                <b>💸 TOTAL FINANCIAL RESPONSIBILITY</b>
                <b className="final-price">
                  $
                  {getTotalCartAmount() === 0
                    ? 0
                    : getTotalCartAmount() + deliveryFee}
                </b>
              </div>
            </div>
            
            {/* CURSED CHECKOUT BUTTON */}
            <button 
              className="cursed-checkout-btn"
              disabled={getTotalCartAmount() === 0}
              onClick={handleCheckoutClick}
              type="button"
            >
              {confirmationLevel === 0 
                ? "🔥 CHECKOUT 🔥" 
                : `CONFIRM STAGE ${confirmationLevel + 1}`}
            </button>

            {confirmationLevel > 0 && (
              <p className="confirmation-counter">
                Confirmation Level: {confirmationLevel}/{confirmationMessages.length}
              </p>
            )}
          </div>
        </div>
      </form>
    </>
  );
};

export default PlaceOrder;
