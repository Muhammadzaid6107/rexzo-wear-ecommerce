import React from "react";
import img1 from "../assets/brandLogo.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleUser } from "@fortawesome/free-solid-svg-icons";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { faCartArrowDown } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
const Navbar = () => {
   const navigate = useNavigate();
  return (
    <div>
      <div className="navbar-container">
        <div className="main-nav">
          <div className="left-side">
            <button className="navbar-button" onClick={() => navigate("/admin")}>
              <FontAwesomeIcon icon={faCircleUser} className="icon1"/>
            </button>
          </div>
          <div className="center-side">
            <img src={img1} alt="" />
          </div>
          <div className="right-side">
            <button className="search">
              <FontAwesomeIcon icon={faMagnifyingGlass} className="icon2" />
            </button>
            <button className="cart">
              <FontAwesomeIcon icon={faCartArrowDown} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
