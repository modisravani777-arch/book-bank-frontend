import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import { FaBook, FaClipboardList, FaUsers, FaCheckCircle } from "react-icons/fa";

function Dashboard() {
  const [stats, setStats] = useState({
    totalBooks: 0,
    availableBooks: 0,
    issuedBooks: 0,
    totalStudents: 0,
  });

  const fetchStats = () => {
    axios.get("http://localhost:3001/dashboard-stats")
      .then(res => setStats(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    // Fetch stats immediately
    fetchStats();

    // Auto-refresh every 5 seconds
    const interval = setInterval(fetchStats, 5000);

    // Clean up interval on unmount
    return () => clearInterval(interval);
  }, []);

  const cardStyle = "card text-white shadow p-3 mb-4";

  return (
    <Layout>
      <h2>Dashboard</h2>

      <div className="row mt-3">
        {/* Total Books */}
        <div className="col-md-3">
          <div className={`${cardStyle} bg-primary`}>
            <div className="d-flex align-items-center">
              <FaBook size={30} className="me-3"/>
              <div>
                <h5>Total Books</h5>
                <h3>{stats.totalBooks}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Available Books */}
        <div className="col-md-3">
          <div className={`${cardStyle} bg-success`}>
            <div className="d-flex align-items-center">
              <FaCheckCircle size={30} className="me-3"/>
              <div>
                <h5>Available Books</h5>
                <h3>{stats.availableBooks}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Issued Books */}
        <div className="col-md-3">
          <div className={`${cardStyle} bg-warning`}>
            <div className="d-flex align-items-center">
              <FaClipboardList size={30} className="me-3"/>
              <div>
                <h5>Issued Books</h5>
                <h3>{stats.issuedBooks}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Total Students */}
        <div className="col-md-3">
          <div className={`${cardStyle} bg-danger`}>
            <div className="d-flex align-items-center">
              <FaUsers size={30} className="me-3"/>
              <div>
                <h5>Total Students</h5>
                <h3>{stats.totalStudents}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;