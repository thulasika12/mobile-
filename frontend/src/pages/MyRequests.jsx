import { useEffect, useState } from "react";
import API from "../api/axios";

const MyRequests = () => {
  const [requests, setRequests] = useState([]);

  const fetchRequests = async () => {
    try {
      const { data } = await API.get("/request/my");
      setRequests(data.requests);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <div className="container py-5">
      <h2 className="mb-4">My Requests</h2>

      {requests.length === 0 ? (
        <p>No requests found</p>
      ) : (
        requests.map((req) => (
          <div className="card mb-4 p-4" key={req._id}>
            <div className="d-flex justify-content-between flex-wrap gap-2">
              <div>
                <h5>Request ID: {req._id}</h5>
                <p className="mb-1"><strong>Status:</strong> {req.status}</p>
                <p className="mb-1"><strong>Total:</strong> LKR {req.totalAmount}</p>
                <p className="mb-1"><strong>Note:</strong> {req.note || "No note"}</p>
                <p className="mb-1"><strong>Admin Message:</strong> {req.adminMessage || "No message yet"}</p>
              </div>
            </div>

            <hr />

            {req.items.map((item, index) => (
              <div key={index} className="mb-2">
                {item.product?.name} - Qty: {item.quantity}
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
};

export default MyRequests;