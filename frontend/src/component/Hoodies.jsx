import React, { useState, useEffect, useRef } from "react";


import Hoddies from "../assets/hoddies.png"
import Outerwear from "../assets/outerwear.jpg"
import Sweatpent from "../assets/sweatpent.webp"
import GraphicTshirt from "../assets/GraphicTshirt.jpg"
import Denim from "../assets/Denim.webp"
import Babytees from "../assets/Babytees.webp"
import Blanks from "../assets/Blanks.webp"
import Sando from "../assets/Sando.webp"

const Hoodies = () => {
  const [page, setPage] = useState(0);
  const pathRef = useRef(null);

  const cardsh = [
    { title: "Hoodies & Sweatshirts", image: Hoddies },
    { title: "Outerwear", image: Outerwear },
    { title: "Sweatpant & Trouser", image: Sweatpent },
    { title: "Graphic T-shirt", image: GraphicTshirt },
    { title: "Denim", image: Denim },
    { title: "Babytees", image: Babytees },
    { title: "Essentials", image: Blanks },
    { title: "Sando", image: Sando },
  ];

  useEffect(() => {
    if (pathRef.current) {
      pathRef.current.style.strokeDashoffset = 0;
    }
  }, []);

  const handleNext = () => setPage(1);
  const handlePrev = () => setPage(0);

  return (
    <div className="hoodies-container">
       <div className="text-h-c">
         <div className="text-h">
            BROWSE OUR 
            BLANK
            
        </div>
        <div className="line-h">

        </div>
       </div>
        
      <div className="slider-wrapper-hoodies">
        {page === 1 && (
          <button id="leftBtn-h" className="btn-h" onClick={handlePrev}>
            &#10094;
          </button>
        )}

        <div className="viewport-h">
          <div
            className="slider-h"
            style={{ transform: `translateX(-${page * 100}%)` }}
          >
            {cardsh.map((cardh, index) => (
              <div key={index} className="card-h">
                <div className="card-content-h">
                  <img src={cardh.image} alt={cardh.title} />
                  <h3>{cardh.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {page === 0 && (
          <button id="rightBtn-h" className="btn-h" onClick={handleNext}>
            &#10095;
          </button>
        )}
      </div>
    </div>
  );
};

export default Hoodies;
