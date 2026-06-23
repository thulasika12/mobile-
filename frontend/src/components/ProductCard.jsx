import { Link } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const ProductCard = ({ product }) => {
  const { userInfo } = useAuth();

  const addToCart = async () => {
    if (!userInfo) {
      alert("Please login first");
      return;
    }

    try {
      await API.post("/cart", {
        productId: product._id,
        quantity: 1
      });
      alert("Added to cart");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add to cart");
    }
  };

  const addToWishlist = async () => {
    if (!userInfo) {
      alert("Please login first");
      return;
    }

    try {
      await API.post("/wishlist", {
        productId: product._id
      });
      alert("Added to wishlist");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add to wishlist");
    }
  };

  return (
    <div className="card h-100 shadow-sm">
      <img
        src={product.image || "https://via.placeholder.com/300x250"}
        className="card-img-top product-image"
        alt={product.name}
      />
      <div className="card-body d-flex flex-column">
        <h5>{product.name}</h5>
        <p className="text-muted">{product.category}</p>
        <h6 className="text-primary mb-3">LKR {product.price}</h6>

        <div className="mt-auto d-grid gap-2">
          <Link to={`/products/${product._id}`} className="btn btn-outline-dark btn-sm">
            View Details
          </Link>

          {userInfo && userInfo.user.role === "user" && (
            <>
              <button className="btn btn-primary btn-sm" onClick={addToCart}>
                Add to Cart
              </button>
              <button className="btn btn-warning btn-sm" onClick={addToWishlist}>
                Add to Wishlist
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;