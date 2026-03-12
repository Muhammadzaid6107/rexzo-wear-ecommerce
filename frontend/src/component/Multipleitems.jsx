import React, { useEffect, useRef, useState } from "react";
import Hoddies from "../assets/hoddies.png"
import Outerwear from "../assets/outerwear.jpg"
import Sweatpent from "../assets/sweatpent.webp"
import GraphicTshirt from "../assets/GraphicTshirt.jpg"
import Denim from "../assets/Denim.webp"
import Babytees from "../assets/Babytees.webp"
import Blanks from "../assets/Blanks.webp"
import Sando from "../assets/Sando.webp"
import { useNavigate } from "react-router-dom";

const Multipleitems = () => {
  const pathRef = useRef(null);
  const [page, setPage] = useState(0);
  const navigate = useNavigate();

  const cardsm = [
    { title: "Hoodies & Sweatshirts", image: Hoddies, price: "$49.99", id: 1 },
    { title: "Outerwear", image: Outerwear, price: "$79.99", id: 2 },
    { title: "Sweatpant & Trouser", image: Sweatpent, price: "$59.99", id: 3 },
    { title: "Graphic T-shirt", image: GraphicTshirt, price: "$29.99", id: 4 },
    { title: "Denim", image: Denim, price: "$69.99", id: 5 },
    { title: "Babytees", image: Babytees, price: "$24.99", id: 6 },
    { title: "Essentials", image: Blanks, price: "$34.99", id: 7 },
    { title: "Sando", image: Sando, price: "$19.99", id: 8 },
  ];

  useEffect(() => {
    const path = pathRef.current;
    if (path) path.style.strokeDashoffset = 0;
  }, []);

  const handleNext = () => setPage(1);
  const handlePrev = () => setPage(0);

  const handleOrder = (item) => {
    navigate('/order-form', { state: { item } });
  };

  return (
    <div className="Multiple-container">
      <div className="Multiple-title">RexzoWear Volume</div>
      
      <div className="line-m"></div>

      <div className="text-m">
        <p>Volume 9 is where our legacy meets new heights: 100ᐩ of the finest designs all in 1 single drop.</p>
      </div>

      <div className="slider-wrapper-Multiple">
        <button 
          id="leftBtn-m" 
          className={`btn-m ${page === 0 ? 'hidden' : ''}`} 
          onClick={handlePrev}
        >
          &#10094;
        </button>

        <div className="viewport-m">
          <div
            className="slider-m"
            style={{ transform: `translateX(-${page * 100}%)` }}
          >
            {cardsm.map((cardm, index) => (
              <div key={index} className="card-m">
                <div className="card-content-m">
                  <img src={cardm.image} alt={cardm.title} />
                  <h3>{cardm.title}</h3>
                  <p className="price-m">{cardm.price}</p>
                  <button 
                    className="order-btn-m"
                    onClick={() => handleOrder(cardm)}
                  >
                    Order Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button 
          id="rightBtn-m" 
          className={`btn-m ${page === 1 ? 'hidden' : ''}`} 
          onClick={handleNext}
        >
          &#10095;
        </button>
      </div>
    </div>
  );
};

export default Multipleitems;