import Sidebar from "../components/sidebar";
import { Outlet } from "react-router-dom";
import "../styles/dashboard.css";

export default function AdminLayout() {
  return (
    <div className="dashboard-container">
      {/* Sidebar stays fixed on the left */}
      <aside className="dashboard-sidebar">
        <Sidebar />
      </aside>

      {/* Main content area */}
      <main className="dashboard-main">
        <div className="dashboard-content">
          <Outlet /> {/* Child routes render here */}
        </div>
      </main>
    </div>
  );
}