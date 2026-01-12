import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/newform.css";

const PatronRegisterForm = () => {
  const [view, setView] = useState(""); // "form" | "list"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [clubId, setClubId] = useState("");
  const [clubs, setClubs] = useState([]);
  const [patrons, setPatrons] = useState([]);
  const [editingPatron, setEditingPatron] = useState(null);

  // Fetch clubs for dropdown
  useEffect(() => {
    axios.get("http://localhost:4000/api/clubs")
      .then(res => setClubs(res.data))
      .catch(err => console.error(err));
  }, []);

  // Fetch patrons for list
  const fetchPatrons = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/patrons");
      setPatrons(res.data);
    } catch (err) {
      console.error("Error fetching patrons:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/api/patrons", {
        name,
        email,
        club: clubId
      });
      alert("Patron created: " + res.data.name);
      setName(""); setEmail(""); setClubId("");
      fetchPatrons();
      setView("list");
    } catch (err) {
      console.error(err);
      alert("Error creating patron");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this patron?")) return;
    try {
      await axios.delete(`http://localhost:4000/api/patrons/${id}`);
      setPatrons(patrons.filter(p => p._id !== id));
    } catch (err) {
      console.error("Error deleting patron:", err);
    }
  };

  const handleEdit = (patron) => {
    setEditingPatron(patron._id);
    setName(patron.name);
    setEmail(patron.email);
    setClubId(patron.club?._id || "");
    setView("form");
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`http://localhost:4000/api/patrons/${editingPatron}`, {
        name,
        email,
        club: clubId
      });
      alert("Patron updated: " + res.data.name);
      setEditingPatron(null);
      setName(""); setEmail(""); setClubId("");
      fetchPatrons();
      setView("list");
    } catch (err) {
      console.error("Error updating patron:", err);
      alert("Error updating patron");
    }
  };

  return (
    <div className="form-page">
      <h1>Patron Management</h1>

      {/* Buttons to toggle views */}
      <div className="button-group">
        <button onClick={() => { setView("form"); setEditingPatron(null); }}>Add Patron</button>
        <button onClick={() => { setView("list"); fetchPatrons(); }}>Show Patron List</button>
      </div>

      {/* Patron Form */}
      {view === "form" && (
        <div className="form-wrapper">
          <form onSubmit={editingPatron ? handleUpdate : handleSubmit}>
            <h2>{editingPatron ? "Edit Patron" : "Create Patron"}</h2>
            <input
              type="text"
              placeholder="Patron Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Patron Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <select value={clubId} onChange={(e) => setClubId(e.target.value)} required>
              <option value="">Select Club</option>
              {clubs.map(club => (
                <option key={club._id} value={club._id}>{club.name}</option>
              ))}
            </select>
            <button type="submit">{editingPatron ? "Update Patron" : "Save Patron"}</button>
          </form>
        </div>
      )}

      {/* Patron List */}
      {view === "list" && (
        <div className="table-container">
          <h2>Patron List</h2>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Club</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {patrons.map(p => (
                <tr key={p._id}>
                  <td>{p.name}</td>
                  <td>{p.email}</td>
                  <td>{p.club ? p.club.name : "—"}</td>
                  <td>
                    <button onClick={() => handleEdit(p)}>Edit</button>
                    <button onClick={() => handleDelete(p._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PatronRegisterForm;