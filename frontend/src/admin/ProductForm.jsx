import { useState } from "react";
import axios from "axios";

export default function ProductForm() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("price", price);
      formData.append("description", description);
      formData.append("image", image);

     const res = await axios.post(
  "http://localhost:3000/products/add",
  formData
);

      alert("Product Added Successfully ✅");
      console.log(res.data);

      setName("");
      setPrice("");
      setDescription("");
      setImage(null);

    } catch (error) {
      console.log(error);
      alert("Error adding product ❌");
    }
  };

  return (
    <div className="product-page">
      <div className="product-card">
        <h2>Add New Product</h2>
        <p className="subtitle">Fill the details below to add product</p>

        <form onSubmit={handleSubmit} className="product-form" action="/upload" method="POST" enctype="multipart/form-data">

          <div className="form-group">
            <label>Product Name</label>
            <input
              type="text"
              placeholder="Enter product name"
              value={name}
              onChange={(e)=>setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              placeholder="Enter product description"
              value={description}
              onChange={(e)=>setDescription(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Price ($)</label>
            <input
              type="number"
              placeholder="Enter price"
              value={price}
              onChange={(e)=>setPrice(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Product Image</label>
            <input
              type="file"
              onChange={(e)=>setImage(e.target.files[0])}
            
              required
            />
          </div>

          <button className="save-btn">Save Product</button>
        </form>
      </div>
    </div>
  );
}
