import { useEffect, useState } from "react";
import axios from "axios";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:3000/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load products");
    }
  };

  const handleDelete = async (id) => {
    // Show confirmation dialog
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await axios.delete(`http://localhost:3000/products/${id}`);
      
      // Remove product from state after successful deletion
      setProducts(products.filter(product => product.id !== id));
      alert("Product deleted successfully");
    } catch (err) {
      console.log(err);
      alert("Failed to delete product");
    }
  };

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Products</h1>
      </div>

      <div className="products-card">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Description</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th> {/* New column for actions */}
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td className="product-info">
                  <img src={p.image} alt={p.name} width="60" />
                  <span>{p.name}</span>
                </td>

                <td>{p.description}</td>
                <td>PKR {p.price}</td>

                <td>
                  <span className="in-stock">Available</span>
                </td>

                <td>
                  <button 
                    onClick={() => handleDelete(p.id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}