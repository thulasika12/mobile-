import { useEffect, useState } from "react";
import API from "../api/axios";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const { data } = await API.get("/products");
      const featured = data.products.filter((p) => p.isFeatured);
      setProducts(featured);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <div className="hero-section text-center text-white d-flex align-items-center">
        <div className="container">
          <h1 className="display-5 fw-bold">Best Mobile Accessories Online</h1>
          <p>Cases, Chargers, Earbuds, Power Banks and more</p>
        </div>
      </div>

      <div className="container py-5">
        <h2 className="mb-4">Featured Products</h2>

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
    </div>
  );
};

export default Home;