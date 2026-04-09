// Layout.jsx
import Sidebar from "./Sidebar";

function Layout({ user, logout, children }) {
  return (
    <div className="d-flex">
      {user && <Sidebar user={user} logout={logout} />}
      <div className={`flex-grow-1 p-3 ${user ? "" : "w-100"}`}>
        {children} {/* Main content */}
      </div>
    </div>
  );
}

export default Layout;