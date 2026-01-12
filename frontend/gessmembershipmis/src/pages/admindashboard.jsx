import Sidebar from "../components/sidebar";
import DashboardCard from "../components/dashboardcard";
import "../styles/dashboard.css";

export default function AdminDashboard() {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <main className="dashboard-main">
        <h2>Admin Dashboard</h2>
        <div className="card-grid">
          <DashboardCard 
            title="Manage Clubs" 
            description="Create, edit, and delete clubs." 
          />
          <DashboardCard 
            title="Approvals" 
            description="Approve new members and club requests." 
          />
          <DashboardCard 
            title="Payments" 
            description="Record and track cash payments." 
          />
          <DashboardCard 
            title="Events" 
            description="Post upcoming events and announcements." 
          />
          <DashboardCard 
            title="Reports" 
            description="View analytics and generate reports." 
          />
        </div>
      </main>
    </div>
  );
}
