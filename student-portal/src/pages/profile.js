import React from "react";
import "../App.css";

const usersData = [
  { id: "S101", name: "John Doe", role: "student", dob:"2000-01-01", email:"john@example.com" },
  { id: "S102", name: "Alice Brown", role: "student", dob:"2001-02-02", email:"alice@example.com" },
  { id: "T201", name: "Jane Smith", role: "teacher", dob:"1980-05-05", email:"jane@example.com" },
  { id: "T202", name: "Robert Johnson", role: "teacher", dob:"1985-06-06", email:"robert@example.com" }
];

function Profile() {
  const userId = localStorage.getItem("userId");
  const user = usersData.find(u => u.id === userId);

  if (!user) return <p>User not found</p>;

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-avatar">{user.name.charAt(0)}</div>
        <h2>{user.name}</h2>
        <p>Role: {user.role.charAt(0).toUpperCase()+user.role.slice(1)}</p>
        <p>Date of Birth: {user.dob}</p>
        <p>Email: {user.email}</p>
      </div>
    </div>
  );
}

export default Profile;
