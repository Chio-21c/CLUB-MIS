import { useState, useEffect } from "react";

export default function AdminReports() {
  const [membersPerClub, setMembersPerClub] = useState([]);
  const [allMembers, setAllMembers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token"); // JWT saved at login

    const fetchReports = async () => {
      try {
        const [clubRes, membersRes] = await Promise.all([
          fetch("http://localhost:4000/api/reports/members-per-club", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch("http://localhost:4000/api/reports/all-members", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        const clubData = await clubRes.json();
        const membersData = await membersRes.json();

        console.log("Club report:", clubData);
        console.log("Members report:", membersData);

        if (clubRes.ok) {
          setMembersPerClub(Array.isArray(clubData) ? clubData : []);
        } else {
          setError(
            clubData.error || clubData.message || "Failed to load club report"
          );
        }

        if (membersRes.ok) {
          setAllMembers(Array.isArray(membersData) ? membersData : []);
        } else {
          setError(
            membersData.error ||
              membersData.message ||
              "Failed to load members report"
          );
        }
      } catch (err) {
        console.error("Error fetching reports:", err);
        setError("⚠️ Failed to fetch reports.");
      }
    };

    fetchReports();
  }, []);

  // Convert data to CSV
  const downloadCSV = (data, filename) => {
    if (!data || data.length === 0) return;

    const headers = Object.keys(data[0]).join(",");
    const rows = data.map((obj) => Object.values(obj).join(",")).join("\n");
    const csvContent = headers + "\n" + rows;

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="reports-page">
      <h2>Reports</h2>
      {error && <p className="error">{error}</p>}

      {/* Members per Club */}
      <section>
        <h3>Members per Club</h3>
        <button
          onClick={() => downloadCSV(membersPerClub, "members-per-club.csv")}
        >
          ⬇️ Download CSV
        </button>
        <table className="reports-table">
          <thead>
            <tr>
              <th>Club Name</th>
              <th>Club ID</th>
              <th>Total Members</th>
            </tr>
          </thead>
          <tbody>
            {membersPerClub.map((row, idx) => (
              <tr key={idx}>
                <td>{row.clubName}</td>
                <td>{row.clubId}</td>
                <td>{row.totalMembers}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* All Members */}
      <section>
        <h3>All Members with Clubs</h3>
        <button onClick={() => downloadCSV(allMembers, "all-members.csv")}>
          ⬇️ Download CSV
        </button>
        <table className="reports-table">
          <thead>
            <tr>
              <th>Admission No</th>
              <th>Name</th>
              <th>Class</th>
              <th>Gender</th>
              <th>Status</th>
              <th>Club Name</th>
              <th>Club ID</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {allMembers.map((m, idx) => (
              <tr key={idx}>
                <td>{m.admissionNo}</td>
                <td>{m.name}</td>
                <td>{m.className}</td>
                <td>{m.gender}</td>
                <td>{m.status}</td>
                <td>{m.clubId?.name}</td>
                <td>{m.clubId?._id}</td>
                <td>{m.clubId?.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
