import { useEffect, useState } from "react";
import API from "../api/axios";

const AdminRequests = () => {
  const [requests, setRequests] = useState([]);
  const [statusData, setStatusData] = useState({});

  const fetchRequests = async () => {
    try {
      const { data } = await API.get("/request");
      setRequests(data.requests);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const updateRequest = async (id) => {
    try {
      await API.put(`/request/${id}/status`, statusData[id]);
      alert("Request updated");
      fetchRequests();
    } catch (error) {
      alert("Update failed");
    }
  };

  const handleChange = (id, field, value) => {
    setStatusData({
      ...statusData,
      [id]: {
        ...statusData[id],
        [field]: value
      }
    });
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4">Customer Requests</h2>

      {requests.map((req) => (
        <div className="card mb-4 p-4" key={req._id}>
          <h5>{req.user?.name}</h5>
          <p className="mb-1">{req.user?.email}</p>
          <p className="mb-1">{req.user?.phone}</p>
          <p className="mb-1"><strong>Total:</strong> LKR {req.totalAmount}</p>
          <p className="mb-1"><strong>Current Status:</strong> {req.status}</p>
          <p className="mb-1"><strong>Note:</strong> {req.note || "No note"}</p>

          <hr />

          <h6>Requested Items</h6>
          {req.items.map((item, index) => (
            <div key={index}>
              {item.product?.name} - Qty: {item.quantity}
            </div>
          ))}

          <hr />

          <div className="row g-3 mt-2">
            <div className="col-md-4">
              <select
                className="form-select"
                onChange={(e) => handleChange(req._id, "status", e.target.value)}
              >
                <option value="">Select Status</option>
                <option value="Pending">Pending</option>
                <option value="Accepted">Accepted</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="col-md-6">
              <input
                className="form-control"
                placeholder="Admin message"
                onChange={(e) => handleChange(req._id, "adminMessage", e.target.value)}
              />
            </div>

            <div className="col-md-2">
              <button className="btn btn-dark w-100" onClick={() => updateRequest(req._id)}>
                Update
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminRequests;