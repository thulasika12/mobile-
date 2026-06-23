import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const AddProduct = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    brand: "",
    price: "",
    stock: "",
    isFeatured: false
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    if (image) data.append("image", image);

    try {
      await API.post("/products", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      alert("Product added successfully");
      navigate("/admin/products");
    } catch (error) {
      alert(error.response?.data?.message || "Add product failed");
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: "700px" }}>
      <h2 className="mb-4">Add Product</h2>

      <form className="card p-4 shadow-sm" onSubmit={submitHandler}>
        <input className="form-control mb-3" name="name" placeholder="Product Name" onChange={handleChange} />
        <textarea className="form-control mb-3" name="description" placeholder="Description" rows="4" onChange={handleChange}></textarea>
        <input className="form-control mb-3" name="category" placeholder="Category" onChange={handleChange} />
        <input className="form-control mb-3" name="brand" placeholder="Brand" onChange={handleChange} />
        <input className="form-control mb-3" name="price" type="number" placeholder="Price" onChange={handleChange} />
        <input className="form-control mb-3" name="stock" type="number" placeholder="Stock" onChange={handleChange} />
        <input className="form-control mb-3" type="file" onChange={(e) => setImage(e.target.files[0])} />

        <div className="form-check mb-3">
          <input className="form-check-input" type="checkbox" name="isFeatured" onChange={handleChange} />
          <label className="form-check-label">Featured Product</label>
        </div>

        <button className="btn btn-dark">Add Product</button>
      </form>
    </div>
  );
};

export default AddProduct;