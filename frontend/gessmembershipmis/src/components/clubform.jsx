import React, { useState } from "react";
import axios from "axios";
import "../styles/newform.css";

const ClubRegisterForm = () => {
  const [view, setView] = useState(""); // "form" | "list"
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [clubs, setClubs] = useState([]);
  const [editingClub, setEditingClub] = useState(null);

  // Fetch clubs for list
  const fetchClubs = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/clubs");
      setClubs(res.data);
    } catch (err) {
      console.error("Error fetching clubs:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/api/clubs", {
        name,
        description,
      });
      alert("Club created: " + res.data.name);
      setName("");
      setDescription("");
      fetchClubs();
      setView("list");
    } catch (err) {
      console.error(err);
      alert("Error creating club");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this club?")) return;
    try {
      await axios.delete(`http://localhost:4000/api/clubs/${id}`);
      setClubs(clubs.filter((c) => c._id !== id));
    } catch (err) {
      console.error("Error deleting club:", err);
    }
  };

  const handleEdit = (club) => {
    setEditingClub(club._id);
    setName(club.name);
    setDescription(club.description);
    setView("form");
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        `http://localhost:4000/api/clubs/${editingClub}`,
        {
          name,
          description,
        }
      );
      alert("Club updated: " + res.data.name);
      setEditingClub(null);
      setName("");
      setDescription("");
      fetchClubs();
      setView("list");
    } catch (err) {
      console.error("Error updating club:", err);
      alert("Error updating club");
    }
  };

  return (
    <div className="form-page">
      <h1>Club Management</h1>

      {/* Buttons to toggle views */}
      <div className="button-group">
        <button
          onClick={() => {
            setView("form");
            setEditingClub(null);
          }}
        >
          Add Club
        </button>
        <button
          onClick={() => {
            setView("list");
            fetchClubs();
          }}
        >
          Show Club List
        </button>
      </div>

      {/* Club Form */}
      {view === "form" && (
        <div className="form-wrapper">
          <form onSubmit={editingClub ? handleUpdate : handleSubmit}>
            <h2>{editingClub ? "Edit Club" : "Create Club"}</h2>
            <input
              type="text"
              placeholder="Club Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <textarea
              placeholder="Club Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <button type="submit">
              {editingClub ? "Update Club" : "Save Club"}
            </button>
          </form>
        </div>
      )}

      {/* Club List */}
      {view === "list" && (
        <div className="table-container">
          <h2>Club List</h2>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {clubs.map((c) => (
                <tr key={c._id}>
                  <td>{c.name}</td>
                  <td>{c.description}</td>
                  <td>
                    <button onClick={() => handleEdit(c)}>Edit</button>
                    <button onClick={() => handleDelete(c._id)}>Delete</button>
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

export default ClubRegisterForm;