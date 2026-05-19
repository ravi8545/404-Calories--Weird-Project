import React from "react";
import "./ExploreMenu.css";
import { menu_list } from "../../assets/assets";

// CURSED MENU - Intentionally confusing category selection
const ExploreMenu = ({ category, setCategory }) => {
  return (
    <div className="explore-menu cursed-menu" id="explore-menu">
      <h1 className="cursed-menu-title">🔥 Explore Our Questionable Menu 🔥</h1>
      <p className="explore-menu-text cursed-menu-text">
        Choose from our bewildering menu of dishes that will judge your food choices. 
        Our mission is to confuse your palate and emotionally damage your wallet, one curse at a time.
      </p>
      
      {/* HORIZONTAL SCROLLING NIGHTMARE */}
      <div className="explore-menu-list cursed-menu-list">
        {menu_list.map((item, index) => {
          return (
            <div
              key={index}
              className="explore-menu-list-item cursed-menu-item"
              onClick={() =>
                setCategory((prev) =>
                  prev === item.menu_name ? "All" : item.menu_name
                )
              }
            >
              <img
                src={item.menu_image}
                className={category === item.menu_name ? "active cursed-active" : ""}
                alt="menu_image"
              />
              <p className="cursed-menu-label">{item.menu_name}</p>
            </div>
          );
        })}
      </div>
      <hr className="cursed-hr" />
    </div>
  );
};

export default ExploreMenu;
