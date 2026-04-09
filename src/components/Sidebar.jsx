import { NavLink } from "react-router-dom";
import { FaBook, FaClipboardList, FaUsers, FaCheckCircle, FaSignOutAlt } from "react-icons/fa";

function Sidebar({ user, logout }) {
  const linkClass = ({ isActive }) =>
    `list-group-item list-group-item-action ${isActive ? "active" : ""}`;

  return (
    <div className="d-flex flex-column bg-light vh-100 p-3 shadow" style={{ width: "220px" }}>
      <h3 className="mb-4">Book Bank</h3>
      <div className="list-group flex-grow-1">
        <NavLink to="/" className={linkClass} end>
          <FaCheckCircle className="me-2" /> Dashboard
        </NavLink>
        {user && user.role === "admin" && (
          <NavLink to="/books" className={linkClass}>
            <FaBook className="me-2" /> Books
          </NavLink>
        )}
        <NavLink to="/issue" className={linkClass}>
          <FaClipboardList className="me-2" /> Issue Books
        </NavLink>
        {user && user.role === "admin" && (
          <NavLink to="/students" className={linkClass}>
            <FaUsers className="me-2" /> Students
          </NavLink>
        )}
      </div>

      <button className="btn btn-danger mt-auto" onClick={logout}>
        <FaSignOutAlt className="me-2" /> Logout
      </button>
    </div>
  );
}

export default Sidebar;