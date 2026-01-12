import { useState, useEffect } from "react";

export default function MembershipForm({ onClose = () => {} }) {
  const [clubs, setClubs] = useState([]);
  const [form, setForm] = useState({
    admissionNo: "",
    name: "",
    className: "",
    gender: "",
    clubId: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔎 Fetch clubs created by admin from backend
  useEffect(() => {
    fetch("http://localhost:4000/api/clubs")
      .then(res => res.json())
      .then(data => {
        // ✅ depends on your controller response
        setClubs(data.clubs || data);
      })
      .catch(err => console.error("Error fetching clubs:", err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:4000/api/memberships", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        alert("✅ Membership request submitted! Awaiting approval.");
        setForm({
          admissionNo: "",
          name: "",
          className: "",
          gender: "",
          clubId: "",
        });
        onClose();
      } else {
        setError(data.message || "❌ Failed to submit membership request.");
      }
    } catch {
      setError("⚠️ Error connecting to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="membership-form">
      <h3>Club Membership Form</h3>

      {error && <p className="error">{error}</p>}

      <input
        type="text"
        name="admissionNo"
        placeholder="Admission Number"
        value={form.admissionNo}
        onChange={(e) => setForm({ ...form, admissionNo: e.target.value })}
        required
      />
      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />
      <input
        type="text"
        name="className"
        placeholder="Class (e.g. Form 2B)"
        value={form.className}
        onChange={(e) => setForm({ ...form, className: e.target.value })}
        required
      />
      <select
        name="gender"
        value={form.gender}
        onChange={(e) => setForm({ ...form, gender: e.target.value })}
        required
      >
        <option value="">Select Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

      {/* ✅ Clubs dropdown now shows real clubs from backend */}
      <select
        name="clubId"
        value={form.clubId}
        onChange={(e) => setForm({ ...form, clubId: e.target.value })}
        required
      >
        <option value="">Select Club</option>
        {clubs.length > 0 ? (
          clubs.map((club) => (
            <option key={club._id} value={club._id}>
              {club.name}
            </option>
          ))
        ) : (
          <option disabled>No clubs available</option>
        )}
      </select>

      <div className="form-actions">
        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Request"}
        </button>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </div>
    </form>
  );
}