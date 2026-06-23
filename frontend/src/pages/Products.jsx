import { useEffect, useState } from "react";
import API from "../api/axios";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data } = await API.get(`/products?keyword=${keyword}&category=${category}`);
      setProducts(data.products);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [category]);

  return (
    <div className="container py-5">
      <h2 className="mb-4">All Products</h2>

      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="Search products..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Phone Cases">Phone Cases</option>
            <option value="Chargers">Chargers</option>
            <option value="Cables">Cables</option>
            <option value="Audio Accessories">Audio Accessories</option>
            <option value="Power Banks">Power Banks</option>
          </select>
        </div>
        <div className="col-md-2">
          <button className="btn btn-dark w-100" onClick={fetchProducts}>
            Search
          </button>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="row g-4">
          {products.map((product) => (
            <div className="col-md-4 col-lg-3" key={product._id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;