import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import Cart from "./pages/Cart/Cart";
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder";
import Footer from "./components/Footer/Footer";
import LoginPopup from "./components/LoginPopup/LoginPopup";
import FakeAds from "./components/FakeAds/FakeAds";
import UselessPopup from "./components/UselessPopup/UselessPopup";
import NotificationToast from "./components/NotificationToast/NotificationToast";
import { getRandomUselessPopup, getRandomToast } from "./utils/uselessPopups";

const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [popups, setPopups] = useState([]);
  const [toasts, setToasts] = useState([]);

  // Random popup trigger - one every 15-30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const newPopup = {
        id: Date.now(),
        message: getRandomUselessPopup(),
      };
      setPopups((prev) => [...prev, newPopup]);
    }, 15000 + Math.random() * 15000);

    return () => clearInterval(interval);
  }, []);

  // Random toast trigger - one every 20-40 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const newToast = {
        id: Date.now(),
        message: getRandomToast(),
      };
      setToasts((prev) => [...prev, newToast]);
    }, 20000 + Math.random() * 20000);

    return () => clearInterval(interval);
  }, []);

  const removePopup = (id) => {
    setPopups((prev) => prev.filter((p) => p.id !== id));
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <>
      {/* CURSED FEATURES */}
      <FakeAds />
      
      {/* Random useless popups */}
      {popups.map((popup) => (
        <UselessPopup
          key={popup.id}
          message={popup.message}
          onClose={() => removePopup(popup.id)}
        />
      ))}

      {/* Random notification toasts */}
      {toasts.map((toast) => (
        <NotificationToast
          key={toast.id}
          message={toast.message}
          onClose={() => removeToast(toast.id)}
          position="random"
        />
      ))}

      {showLogin ? <LoginPopup setShowLogin={setShowLogin} /> : <></>}
      <div className="app">
        <Navbar setShowLogin={setShowLogin} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
};

export default App;
