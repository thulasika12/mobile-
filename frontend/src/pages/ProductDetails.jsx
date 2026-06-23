import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import Loader from "../components/Loader";
import { useAuth } from "../context/AuthContext";

const ProductDetails = () => {
  const { id } = useParams();
  const { userInfo } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProduct = async () => {
    try {
      const { data } = await API.get(`/products/${id}`);
      setProduct(data.product);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const addToCart = async () => {
    try {
      await API.post("/cart", { productId: product._id, quantity: 1 });
      alert("Added to cart");
    } catch (error) {
      alert(error.response?.data?.message || "Failed");
    }
  };

  const addToWishlist = async () => {
    try {
      await API.post("/wishlist", { productId: product._id });
      alert("Added to wishlist");
    } catch (error) {
      alert(error.response?.data?.message || "Failed");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="container py-5">
      <div className="row g-4">
        <div className="col-md-5">
          <img src={product.image} alt={product.name} className="img-fluid rounded shadow-sm" />
        </div>

        <div className="col-md-7">
          <h2>{product.name}</h2>
          <p className="text-muted">{product.category}</p>
          <h4 className="text-primary">LKR {product.price}</h4>
          <p>{product.description}</p>
          <p><strong>Brand:</strong> {product.brand}</p>
          <p><strong>Stock:</strong> {product.stock}</p>

          {userInfo && userInfo.user.role === "user" && (
            <div className="d-flex gap-2">
              <button className="btn btn-dark" onClick={addToCart}>Add to Cart</button>
              <button className="btn btn-warning" onClick={addToWishlist}>Add to Wishlist</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;