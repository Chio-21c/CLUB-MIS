import { useState, useEffect } from "react";
import "../styles/dashboard.css";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

export default function DashboardOverview() {
  const [stats, setStats] = useState({
    totalClubs: 0,
    totalMembers: 0,
    totalPatrons: 0,
    membersPerClub: [],
  });
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/dashboard/overview", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        const data = await res.json();

        console.log("Dashboard response:", data); // Debug

        if (res.ok) {
          setStats({
            totalClubs: data.totalClubs || 0,
            totalMembers: data.totalMembers || 0,
            totalPatrons: data.totalPatrons || 0,
            membersPerClub: data.membersPerClub || [],
          });
        } else {
          setError(data.error || "Failed to load dashboard stats");
        }
      } catch (err) {
        console.error("Error fetching dashboard stats:", err);
        setError("⚠️ Failed to fetch dashboard stats.");
      }
    };

    fetchStats();
  }, []);

  // Pie chart for overall stats
  const pieData = {
    labels: ["Clubs", "Members", "Patrons"],
    datasets: [
      {
        data: [stats.totalClubs, stats.totalMembers, stats.totalPatrons],
        backgroundColor: ["#3498db", "#f39c12", "#e74c3c"],
        borderColor: ["#2980b9", "#d35400", "#c0392b"],
        borderWidth: 1,
      },
    ],
  };

  const pieOptions = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "bottom",
        labels: {
          boxWidth: 20,
          padding: 15,
          font: { size: 14 },
        },
      },
    },
  };

  // Bar chart for members per club
  const barData = {
    labels: stats.membersPerClub.map((c) => c.clubName),
    datasets: [
      {
        label: "Members per Club",
        data: stats.membersPerClub.map((c) => c.totalMembers),
        backgroundColor: "#2ecc71",
      },
    ],
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => `Members: ${context.raw}`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100, // 👈 Fixed maximum so chart size stays constant
        ticks: {
          stepSize: 10,
        },
      },
    },
  };

  return (
    <div className="overview">
      <h2>Dashboard Overview</h2>
      {error && <p className="error">{error}</p>}

      {/* Totals */}
      <div className="overview-grid">
        <div className="stat-card">
          <h3>Total Clubs</h3>
          <p>{stats.totalClubs}</p>
        </div>
        <div className="stat-card">
          <h3>Total Members</h3>
          <p>{stats.totalMembers}</p>
        </div>
        <div className="stat-card">
          <h3>Total Patrons</h3>
          <p>{stats.totalPatrons}</p>
        </div>
      </div>

      {/* Pie chart */}
      <div className="chart-container">
        <Pie data={pieData} options={pieOptions} width={250} height={250} />
      </div>

      {/* Members per club */}
      <div className="club-stats">
        <h3>Members per Club</h3>
        {stats.membersPerClub.length === 0 ? (
          <p>No approved members yet.</p>
        ) : (
          <>
            <Bar data={barData} options={barOptions} />
            <ul>
              {stats.membersPerClub.map((c) => (
                <li key={c.clubId}>
                  {c.clubName}: {c.totalMembers}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}