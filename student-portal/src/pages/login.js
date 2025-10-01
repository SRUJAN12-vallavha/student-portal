import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

const usersData = [
  { id: "S101", role: "student", name: "John Doe", dob: "2000-01-01", password: "12345" },
  { id: "S102", role: "student", name: "Alice Brown", dob: "2001-02-02", password: "54321" },
  { id: "T201", role: "teacher", name: "Jane Smith", dob: "1980-05-05", password: "admin1" },
  { id: "T202", role: "teacher", name: "Robert Johnson", dob: "1985-06-06", password: "admin2" }
];

function Login() {
  const [userId, setUserId] = useState("");
  const [dob, setDob] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState("");

  const navigate = useNavigate();

  function generateCaptcha() {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  }

  const refreshCaptcha = () => setCaptcha(generateCaptcha());

  const handleLogin = () => {
    const user = usersData.find(
      (u) => u.id === userId && u.dob === dob && u.password === password
    );

    if (!user) {
      alert("Invalid credentials!");
      return;
    }

    if (captchaInput.toUpperCase() !== captcha) {
      alert("Invalid captcha!");
      refreshCaptcha();
      return;
    }

    localStorage.setItem("userId", user.id);
    localStorage.setItem("role", user.role);
    navigate("/dashboard");
  };

  return (
    <div className="login-bg">
      <div className="container login-card">
        <h2>Student/Teacher Portal</h2>

        <input
          type="text"
          placeholder="Enter User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <input
          type="date"
          placeholder="Enter Date of Birth"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="captcha-container">
          <input
            type="text"
            placeholder="Enter Captcha"
            value={captchaInput}
            onChange={(e) => setCaptchaInput(e.target.value)}
          />
          <div className="captcha-box" onClick={refreshCaptcha}>
            {captcha} &#x21bb;
          </div>
        </div>

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;
