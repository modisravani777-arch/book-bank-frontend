import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login({ setUser }) {
  const [isSignup, setIsSignup] = useState(false);

  const [name, setName] = useState("");
  const [role, setRole] = useState("student");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await axios.post("http://localhost:3001/login", {
      email,
      password
    });

    if (res.data.status === "success") {
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);
      navigate("/");
    } else {
      alert("Invalid login");
    }
  };

  const handleSignup = async () => {
    await axios.post("http://localhost:3001/signup", {
      name,
      email,
      password,
      role
    });

    alert("Account created! Now login");
    setIsSignup(false);
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h3 className="mb-3 text-center">
        {isSignup ? "Signup" : "Login"}
      </h3>

      {isSignup && (
        <>
          <input
            className="form-control mb-2"
            placeholder="Name"
            onChange={(e) => setName(e.target.value)}
          />

          <select
            className="form-control mb-2"
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>
        </>
      )}

      <input
        className="form-control mb-2"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        className="form-control mb-3"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      {isSignup ? (
        <button className="btn btn-success w-100" onClick={handleSignup}>
          Signup
        </button>
      ) : (
        <button className="btn btn-primary w-100" onClick={handleLogin}>
          Login
        </button>
      )}

      <div className="text-center mt-3">
        {isSignup ? (
          <span onClick={() => setIsSignup(false)} style={{ cursor: "pointer" }}>
            Already have account? Login
          </span>
        ) : (
          <span onClick={() => setIsSignup(true)} style={{ cursor: "pointer" }}>
            New user? Signup
          </span>
        )}
      </div>
    </div>
  );
}

export default Login;