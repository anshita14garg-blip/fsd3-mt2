import { useEffect, useState } from "react";
import { getDashboard } from "../services/dashboard.service";

function Dashboard() {
  const [data, setData] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });

  useEffect(() => {
    getDashboard()
      .then(setData)
      .catch((error) => alert(error.message));
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>

      <div className="dashboard">
        <div className="box">
          <h3>Total Complaints</h3>
          <h2>{data.total}</h2>
        </div>

        <div className="box">
          <h3>Pending</h3>
          <h2>{data.pending}</h2>
        </div>

        <div className="box">
          <h3>In Progress</h3>
          <h2>{data.inProgress}</h2>
        </div>

        <div className="box">
          <h3>Resolved</h3>
          <h2>{data.resolved}</h2>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
