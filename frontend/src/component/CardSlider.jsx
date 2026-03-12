import React, { useState } from "react";
import Hoddies from "../assets/hoddies.png"
import Outerwear from "../assets/outerwear.jpg"
import Sweatpent from "../assets/sweatpent.webp"
import GraphicTshirt from "../assets/GraphicTshirt.jpg"
import Denim from "../assets/Denim.webp"
import Babytees from "../assets/Babytees.webp"
import Blanks from "../assets/Blanks.webp"
import Sando from "../assets/Sando.webp"
 
const CardSlider = () => {
  const [page, setPage] = useState(0); 

  
  const cards = [
    { title: "Hoodies & sweatshirts", image: Hoddies },
    { title: "Outerwear", image: Outerwear },
    { title: "Sweatpent & Trouser", image: Sweatpent },
    { title: "Graphic T-shirt", image: GraphicTshirt},
    { title: "Denim", image: Denim },
    { title: "Babytees", image: Babytees },
    { title: "Essentials", image: Blanks },
    { title: "Sando", image: Sando },
  ];

  const handleNext = () => setPage(1);
  const handlePrev = () => setPage(0);

  return (
    <div className="slider-wrapper">
      {page === 1 && (
        <button id="leftBtn" className="btn" onClick={handlePrev}>
          &#10094;
        </button>
      )}

      <div className="viewport">
        <div
          className="slider"
          style={{ transform: `translateX(-${page * 100}%)` }}
        >
          {cards.map((card, index) => (
            <div key={index} className="card">
              <div className="card-content">
                <img src={card.image} alt={card.title} />
                <h3>{card.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {page === 0 && (
        <button id="rightBtn" className="btn" onClick={handleNext}>
          &#10095;
        </button>
      )}
    </div>
  );
};

export default CardSlider;
