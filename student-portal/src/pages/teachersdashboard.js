import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function TeacherDashboard() {
  const navigate = useNavigate();
  const teacherName = localStorage.getItem("userName");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="page">
      <h1>Welcome, {teacherName} 👩‍🏫</h1>
      <nav>
        <Link to="/teacher-dashboard">Dashboard</Link>
        <Link to="/teacher-students">Manage Students</Link>
        <Link to="/teacher-results">Enter Results</Link>
        <button onClick={handleLogout} style={{ marginLeft: "15px" }}>Logout</button>
      </nav>
      <p>This is the Teacher Dashboard.</p>
    </div>
  );
}

export default TeacherDashboard;
