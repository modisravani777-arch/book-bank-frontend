import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import Issue from "./pages/Issue";
import Students from "./pages/Students";
import Layout from "./components/Layout";

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login setUser={setUser} />} />

        <Route
          path="/*"
          element={
            user ? (
              <Layout user={user} logout={logout}>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  {user.role === "admin" && <Route path="/books" element={<Books />} />}
                  <Route path="/issue" element={<Issue />} />
                  {user.role === "admin" && <Route path="/students" element={<Students />} />}
                  <Route path="*" element={<Navigate to="/" />} />
                </Routes>
              </Layout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;