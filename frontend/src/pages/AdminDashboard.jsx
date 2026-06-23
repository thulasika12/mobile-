import { useEffect, useState } from "react";
import API from "../api/axios";

const AdminDashboard = () => {
  const [stats, setStats] = useState({});

  const fetchStats = async () => {
    try {
      const { data } = await API.get("/dashboard");
      setStats(data.stats);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="container py-5">
      <h2 className="mb-4">Admin Dashboard</h2>

      <div className="row g-4">
        <div className="col-md-3">
          <div className="card p-4 shadow-sm">
            <h5>Total Users</h5>
            <h3>{stats.totalUsers}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-4 shadow-sm">
            <h5>Total Products</h5>
            <h3>{stats.totalProducts}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-4 shadow-sm">
            <h5>Total Requests</h5>
            <h3>{stats.totalRequests}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-4 shadow-sm">
            <h5>Pending Requests</h5>
            <h3>{stats.pendingRequests}</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;