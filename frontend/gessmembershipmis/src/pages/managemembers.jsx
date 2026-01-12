import { useState, useEffect } from "react";

export default function AdminApprovals() {
  const [members, setMembers] = useState([]);
  const [error, setError] = useState("");
  const [editingMember, setEditingMember] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", clubName: "" });

  useEffect(() => {
    const token = localStorage.getItem("token");

    const fetchMembers = async () => {
      try {
        // Fetch all members (not just pending)
        const res = await fetch("http://localhost:4000/api/memberships", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        setMembers(data.memberships || []);
      } catch (err) {
        console.error("Error fetching members:", err);
        setError("⚠️ Failed to fetch members.");
      }
    };

    fetchMembers();
  }, []);

  // Approve/Reject Members
  const approveMember = async (id) => {
    await fetch(`http://localhost:4000/api/memberships/${id}/approve`, {
      method: "PATCH",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    });
    setMembers(prev =>
      prev.map(m => (m._id === id ? { ...m, status: "approved" } : m))
    );
  };

  const rejectMember = async (id) => {
    await fetch(`http://localhost:4000/api/memberships/${id}/reject`, {
      method: "PATCH",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    });
    setMembers(prev =>
      prev.map(m => (m._id === id ? { ...m, status: "rejected" } : m))
    );
  };

  // Delete Member
  const deleteMember = async (id) => {
    if (!window.confirm("Are you sure you want to delete this member?")) return;
    await fetch(`http://localhost:4000/api/memberships/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    });
    setMembers(prev => prev.filter(m => m._id !== id));
  };

  // Edit Member
  const startEdit = (member) => {
    setEditingMember(member._id);
    setEditForm({
      name: member.name || member.studentName,
      clubName: member.clubId?.name || member.clubName,
    });
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const saveEdit = async (id) => {
    await fetch(`http://localhost:4000/api/memberships/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(editForm),
    });

    setMembers(prev =>
      prev.map(m => (m._id === id ? { ...m, ...editForm } : m))
    );
    setEditingMember(null);
  };

  return (
    <div className="approvals-page">
      <h2>Manage Members</h2>
      {error && <p className="error">{error}</p>}

      <section>
        <table className="approvals-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Club</th>
              <th>Status</th>
              <th style={{ width: 320 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.length === 0 ? (
              <tr><td colSpan="4">No members found</td></tr>
            ) : (
              members.map(member => (
                <tr key={member._id}>
                  <td>
                    {editingMember === member._id ? (
                      <input
                        type="text"
                        name="name"
                        value={editForm.name}
                        onChange={handleEditChange}
                      />
                    ) : (
                      member.name || member.studentName
                    )}
                  </td>
                  <td>
                    {editingMember === member._id ? (
                      <input
                        type="text"
                        name="clubName"
                        value={editForm.clubName}
                        onChange={handleEditChange}
                      />
                    ) : (
                      member.clubId?.name || member.clubName
                    )}
                  </td>
                  <td>{member.status || "pending"}</td>
                  <td>
                    {editingMember === member._id ? (
                      <>
                        <button onClick={() => saveEdit(member._id)}>💾 Save</button>
                        <button onClick={() => setEditingMember(null)}>❌ Cancel</button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => approveMember(member._id)}>✅ Approve</button>
                        <button onClick={() => rejectMember(member._id)}>❌ Reject</button>
                        <button onClick={() => startEdit(member)}>✏️ Edit</button>
                        <button onClick={() => deleteMember(member._id)}>🗑️ Delete</button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}