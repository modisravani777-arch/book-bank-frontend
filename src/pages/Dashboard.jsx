import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import { FaBook, FaClipboardList, FaUsers, FaCheckCircle } from "react-icons/fa";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [stats, setStats] = useState({
    totalBooks: 0,
    availableBooks: 0,
    issuedBooks: 0,
    totalStudents: 0,
  });

  const [overdue, setOverdue] = useState(0);

  const fetchStats = () => {
    axios.get("http://localhost:3001/dashboard-stats")
      .then(res => setStats(res.data))
      .catch(err => console.log(err));

    // fetch overdue
    axios.get("http://localhost:3001/issued-books")
      .then(res => {
        const today = new Date();

        const overdueBooks = res.data.filter(b =>
          b.status === "issued" &&
          new Date(b.due_date) < today
        );

        setOverdue(overdueBooks.length);
      });
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  const cardStyle = "card text-white shadow p-3 mb-4";

  return (
    <Layout>
      <h2>Dashboard</h2>

      {/* WELCOME */}
      <div className="card shadow mt-3 p-3 text-center">
        <h4>Welcome, {user?.name} 👋</h4>
        <p className="text-muted">
          Manage books, issue and return easily. Track activity.
        </p>

        <div>
          <button
            className="btn btn-primary me-2"
            onClick={() => window.location.href="/books"}
          >
            Browse Books
          </button>

          <button
            className="btn btn-success"
            onClick={() => window.location.href="/issue"}
          >
            Issue Book
          </button>
        </div>
      </div>

      {/* OVERDUE ALERT */}
      {overdue > 0 && (
        <div className="alert alert-danger mt-3">
          ⚠️ {overdue} Book(s) Overdue
        </div>
      )}

      {/* STATS CARDS */}
      <div className="row mt-3">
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

      {/* PIE CHART */}
      <div className="card shadow mt-4 p-4">
        <h5 className="text-center mb-3">Books Overview</h5>

        <div style={{ width: "300px", margin: "auto" }}>
          <Pie
            data={{
              labels: ["Available Books", "Issued Books"],
              datasets: [
                {
                  data: [
                    stats.availableBooks || 0,
                    stats.issuedBooks || 0
                  ],
                  backgroundColor: [
                    "#28a745",
                    "#ffc107"
                  ],
                  borderWidth: 1
                }
              ]
            }}
          />
        </div>
      </div>

    </Layout>
  );
}

export default Dashboard;