import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

const coursesData = [
  { code: "CSE101", name: "Computer Science Basics", instructor: "Jane Smith", students: ["John Doe","Alice Brown"] },
  { code: "MAT101", name: "Mathematics I", instructor: "Robert Johnson", students: ["John Doe"] },
  { code: "PHY101", name: "Physics I", instructor: "Robert Johnson", students: ["Alice Brown"] }
];

const usersData = [
  { id: "S101", name: "John Doe", role: "student" },
  { id: "S102", name: "Alice Brown", role: "student" },
  { id: "T201", name: "Jane Smith", role: "teacher" },
  { id: "T202", name: "Robert Johnson", role: "teacher" }
];

function Dashboard() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const role = localStorage.getItem("role");
  const user = usersData.find(u => u.id === userId);

  if (!user) return <p>User not found</p>;

  const userCourses = role === "student"
    ? coursesData.filter(c => c.students.includes(user.name))
    : coursesData.filter(c => c.instructor === user.name);

  const totalStudents = role === "teacher"
    ? userCourses.reduce((sum, c) => sum + c.students.length, 0)
    : 0;

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      <h2>Welcome, {user.name}</h2>
      <p className="role-text">Role: {role.charAt(0).toUpperCase() + role.slice(1)}</p>

      <div className="dashboard-cards">
        <Link to="/profile" className="card-link">
          <div className="dashboard-card"><h3>Profile</h3><p>View your profile</p></div>
        </Link>

        <Link to="/courses" className="card-link">
          <div className="dashboard-card"><h3>Courses</h3><p>{userCourses.length} courses assigned</p></div>
        </Link>

        <Link to="/results" className="card-link">
          <div className="dashboard-card">
            <h3>{role==="teacher"?"Students & Results":"Results"}</h3>
            <p>{role==="teacher"?`Total Students: ${totalStudents}`:"Check your exam results"}</p>
          </div>
        </Link>
      </div>

      <button className="logout-btn" onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;
