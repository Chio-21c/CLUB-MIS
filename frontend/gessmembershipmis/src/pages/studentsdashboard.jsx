import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/students.css";
import MembershipForm from "../components/membershipform";

export default function StudentDashboard() {
  const clubs = [
    { _id: 1, name: "Science Club", imageUrl: "/images/science-club.png" },
    { _id: 2, name: "Drama Club", imageUrl: "/images/drama-club.png" },
    { _id: 3, name: "Sports Club", imageUrl: "/images/sports-club.png" },
    { _id: 4, name: "Music Club", imageUrl: "/images/music-club.png" },
    { _id: 5, name: "Art Club", imageUrl: "/images/art-club.png" },
    { _id: 6, name: "Debate Club", imageUrl: "/images/debate-club.png" },
    { _id: 7, name: "Environment Club", imageUrl: "/images/environment-club.png" },
  ];

  const [showMembershipForm, setShowMembershipForm] = useState(false);

  return (
    <div className="student-dashboard">
      {/* Header */}
      <header className="header">
        <h1>Gardens Estate Secondary School Club MIS System</h1>
        <Link to="/login" className="login-btn">
          Admin Login
        </Link>
      </header>

      {/* Clubs moving background */}
      <section className="club-carousel">
        <div className="carousel-track">
          {clubs.map((club) => (
            <div key={club._id} className="club-card">
              <img src={club.imageUrl} alt={club.name} />
              <p>{club.name}</p>
            </div>
          ))}
          {/* Duplicate set for seamless scrolling */}
          {clubs.map((club) => (
            <div key={`${club._id}-dup`} className="club-card">
              <img src={club.imageUrl} alt={club.name} />
              <p>{club.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Join button */}
      <div className="join-section">
        <button
          className="join-btn"
          onClick={() => setShowMembershipForm(!showMembershipForm)}
        >
          ✨ Join a Club
        </button>
      </div>

      {/* Membership Form */}
      {showMembershipForm && (
        <div className="membership-form-container">
          <MembershipForm clubs={clubs} />
        </div>
      )}
    </div>
  );
}