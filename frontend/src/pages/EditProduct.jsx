import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/axios";

const EditProduct = () => {
  const { id } = useParams();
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

  const fetchProduct = async () => {
    try {
      const { data } = await API.get(`/products/${id}`);
      setFormData({
        name: data.product.name,
        description: data.product.description,
        category: data.product.category,
        brand: data.product.brand,
        price: data.product.price,
        stock: data.product.stock,
        isFeatured: data.product.isFeatured
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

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
      await API.put(`/products/${id}`, data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      alert("Product updated successfully");
      navigate("/admin/products");
    } catch (error) {
      alert(error.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: "700px" }}>
      <h2 className="mb-4">Edit Product</h2>

      <form className="card p-4 shadow-sm" onSubmit={submitHandler}>
        <input className="form-control mb-3" name="name" value={formData.name} onChange={handleChange} />
        <textarea className="form-control mb-3" name="description" rows="4" value={formData.description} onChange={handleChange}></textarea>
        <input className="form-control mb-3" name="category" value={formData.category} onChange={handleChange} />
        <input className="form-control mb-3" name="brand" value={formData.brand} onChange={handleChange} />
        <input className="form-control mb-3" type="number" name="price" value={formData.price} onChange={handleChange} />
        <input className="form-control mb-3" type="number" name="stock" value={formData.stock} onChange={handleChange} />
        <input className="form-control mb-3" type="file" onChange={(e) => setImage(e.target.files[0])} />

        <div className="form-check mb-3">
          <input className="form-check-input" type="checkbox" name="isFeatured" checked={formData.isFeatured} onChange={handleChange} />
          <label className="form-check-label">Featured Product</label>
        </div>

        <button className="btn btn-dark">Update Product</button>
      </form>
    </div>
  );
};

export default EditProduct;