import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const { data } = await API.get("/products");
      setProducts(data.products);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await API.delete(`/products/${id}`);
      alert("Product deleted");
      fetchProducts();
    } catch (error) {
      alert("Delete failed");
    }
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between mb-4">
        <h2>Manage Products</h2>
        <Link to="/admin/products/add" className="btn btn-dark">
          Add Product
        </Link>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered">
          <thead className="table-dark">
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td>
                  <img src={product.image} alt={product.name} width="60" />
                </td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>LKR {product.price}</td>
                <td>{product.stock}</td>
                <td>
                  <Link className="btn btn-sm btn-primary me-2" to={`/admin/products/edit/${product._id}`}>
                    Edit
                  </Link>
                  <button className="btn btn-sm btn-danger" onClick={() => deleteProduct(product._id)}>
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
};

export default AdminProducts;