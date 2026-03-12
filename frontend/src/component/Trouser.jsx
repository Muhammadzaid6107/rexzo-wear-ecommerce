import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const Trouser = () => {
  const pathRef = useRef(null);
  const [page, setPage] = useState(0);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Fetch products from API
  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const path = pathRef.current;
    if (path) path.style.strokeDashoffset = 0;
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:3000/products");
      
      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }
      
      const data = await response.json();
      
      // Take only the first 8 products
      const limitedProducts = data.slice(0, 8);
      
      // Map API data to component format
      const mappedProducts = limitedProducts.map((product) => ({
        id: product.id,
        title: product.name,
        price: `$${product.price?.toFixed(2) || "0.00"}`,
        image: product.image,
        description: product.description,
        category: product.category,
      }));
      
      setProducts(mappedProducts);
      setError(null);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to load products. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (page < Math.ceil(products.length / 4) - 1) {
      setPage(page + 1);
    }
  };

  const handlePrev = () => {
    if (page > 0) {
      setPage(page - 1);
    }
  };

  const handleOrder = (item) => {
    navigate('/order-form', { state: { item } });
  };

  // Calculate total pages based on products length (4 products per view)
  const totalPages = Math.ceil(products.length / 4);

  if (loading) {
    return (
      <div className="trouser-container">
        <div className="underline-container">
          <div className="underline-title">RexzoWear Wing</div>
          <svg className="underline-svg" height="22">
            <path
              ref={pathRef}
              className="underline-path"
              d="M0 12 Q 160 30 340 12"
            />
          </svg>
        </div>
        <div className="line"></div>
        <div className="text">
          <p>Fresh drop. Fresh fits. All-new CORE Sweatpants and Trousers.</p>
        </div>
        <div className="loading-container">
          <div className="loading-spinner">Loading products...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="trouser-container">
        <div className="underline-container">
          <div className="underline-title">RexzoWear Wing</div>
          <svg className="underline-svg" height="22">
            <path
              ref={pathRef}
              className="underline-path"
              d="M0 12 Q 160 30 340 12"
            />
          </svg>
        </div>
        <div className="line"></div>
        <div className="text">
          <p>Fresh drop. Fresh fits. All-new CORE Sweatpants and Trousers.</p>
        </div>
        <div className="error-container">
          <p className="error-message">{error}</p>
          <button onClick={fetchProducts} className="retry-button">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="trouser-container">
      <div className="underline-container">
        <div className="underline-title">RexzoWear Wing</div>
        <svg className="underline-svg" height="22">
          <path
            ref={pathRef}
            className="underline-path"
            d="M0 12 Q 160 30 340 12"
          />
        </svg>
      </div>

      <div className="line"></div>

      <div className="text">
        <p>Fresh drop. Fresh fits. All-new CORE Sweatpants and Trousers.</p>
      </div>

      <div className="slider-wrapper-trouser">
        <button 
          id="leftBtn-t" 
          className={`btn-t ${page === 0 ? 'hidden' : ''}`} 
          onClick={handlePrev}
        >
          &#10094;
        </button>

        <div className="viewport-t">
          <div
            className="slider-t"
            style={{ transform: `translateX(-${page * 100}%)` }}
          >
            {products.map((product) => (
              <div key={product.id} className="card-t">
                <div className="card-content-t">
                  <div className="img-container-t">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="product-image-t"
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/300x400?text=Product+Image";
                      }}
                    />
                  </div>
                  <h3>{product.title}</h3>
                  <p className="price-t">{product.price}</p>
                  <button 
                    className="order-btn-t"
                    onClick={() => handleOrder(product)}
                  >
                    Order Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button 
          id="rightBtn-t" 
          className={`btn-t ${page >= totalPages - 1 ? 'hidden' : ''}`} 
          onClick={handleNext}
        >
          &#10095;
        </button>
      </div>

      {/* Optional: Add page indicators */}
      {totalPages > 1 && (
        <div className="page-indicators">
          {[...Array(totalPages)].map((_, index) => (
            <span
              key={index}
              className={`indicator ${page === index ? 'active' : ''}`}
              onClick={() => setPage(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Trouser;