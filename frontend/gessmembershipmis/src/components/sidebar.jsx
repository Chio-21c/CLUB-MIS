import { Link, useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Club MIS</h2>
        <p>Admin Panel</p>
      </div>

      <nav className="sidebar-nav">
        <Link to="/admin-dashboard/overview" className="nav-link">
          📊 Dashboard Overview
        </Link>
        <Link to="/admin-dashboard/register-users" className="nav-link">
          📝 Register Users
        </Link>
        <Link to="/admin-dashboard/patrons" className="nav-link">
          👤 Manage Patrons
        </Link>
        <Link to="/admin-dashboard/clubs" className="nav-link">
          🏫 Manage Clubs
        </Link>
        <Link to="/admin-dashboard/manage-members" className="nav-link">
          ✅ Manage Members
        </Link>
        <Link to="/admin-dashboard/reports" className="nav-link">
          📑 Reports
        </Link>
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>
    </aside>
  );
}