import { useEffect, useState } from "react";
import API from "../api/axios";

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([]);

  const fetchWishlist = async () => {
    try {
      const { data } = await API.get("/wishlist");
      setWishlistItems(data.wishlistItems);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const removeItem = async (id) => {
    try {
      await API.delete(`/wishlist/${id}`);
      fetchWishlist();
    } catch (error) {
      alert("Failed to remove wishlist item");
    }
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4">My Wishlist</h2>

      {wishlistItems.length === 0 ? (
        <p>No items in wishlist</p>
      ) : (
        <div className="row g-4">
          {wishlistItems.map((item) => (
            <div className="col-md-4 col-lg-3" key={item._id}>
              <div className="card h-100">
                <img src={item.product.image} className="card-img-top product-image" alt={item.product.name} />
                <div className="card-body">
                  <h5>{item.product.name}</h5>
                  <p>LKR {item.product.price}</p>
                  <button className="btn btn-danger btn-sm" onClick={() => removeItem(item._id)}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;