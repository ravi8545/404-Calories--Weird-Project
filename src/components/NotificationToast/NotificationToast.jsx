import React, { useEffect } from "react";
import "./NotificationToast.css";

// CURSED FEATURE: Random notification toasts that appear at random positions
// These are intentionally placed in weird spots
const NotificationToast = ({ message, onClose, position = "random" }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const positionClass = position === "random" 
    ? `toast-position-${Math.floor(Math.random() * 4)}`
    : position;

  return (
    <div className={`notification-toast ${positionClass}`}>
      <p>{message}</p>
      <button onClick={onClose} className="toast-close">×</button>
    </div>
  );
};

export default NotificationToast;
