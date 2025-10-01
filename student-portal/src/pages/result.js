import React from "react";
import "../App.css";

const coursesData = [
  {
    code: "CSE101",
    name: "Computer Science Basics",
    department: "Computer Science",
    instructor: "Jane Smith",
    students: [
      { name: "John Doe", marks: 85 },
      { name: "Alice Brown", marks: 92 }
    ]
  },
  {
    code: "MAT101",
    name: "Mathematics I",
    department: "Mathematics",
    instructor: "Robert Johnson",
    students: [
      { name: "John Doe", marks: 90 }
    ]
  },
  {
    code: "PHY101",
    name: "Physics I",
    department: "Physics",
    instructor: "Robert Johnson",
    students: [
      { name: "Alice Brown", marks: 88 }
    ]
  }
];

const usersData = [
  { id: "S101", name: "John Doe", role: "student" },
  { id: "S102", name: "Alice Brown", role: "student" },
  { id: "T201", name: "Jane Smith", role: "teacher" },
  { id: "T202", name: "Robert Johnson", role: "teacher" }
];

function Results() {
  const userId = localStorage.getItem("userId");
  const role = localStorage.getItem("role");

  const user = usersData.find(u => u.id === userId);

  if (!user) return <p>User not found</p>;

  let resultsToShow = [];

  if (role === "student") {
    coursesData.forEach(course => {
      const studentResult = course.students.find(s => s.name === user.name);
      if (studentResult) {
        resultsToShow.push({
          courseCode: course.code,
          courseName: course.name,
          marks: studentResult.marks
        });
      }
    });
  } else if (role === "teacher") {
    coursesData.forEach(course => {
      if (course.instructor === user.name) {
        course.students.forEach(student => {
          resultsToShow.push({
            courseCode: course.code,
            courseName: course.name,
            studentName: student.name,
            marks: student.marks
          });
        });
      }
    });
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>{role.charAt(0).toUpperCase() + role.slice(1)} Results</h2>
        {resultsToShow.length === 0 ? (
          <p>No results available.</p>
        ) : (
          <table className="results-table">
            <thead>
              <tr>
                <th>Course Code</th>
                <th>Course Name</th>
                {role === "teacher" && <th>Student</th>}
                <th>Marks</th>
              </tr>
            </thead>
            <tbody>
              {resultsToShow.map((r, index) => (
                <tr key={index}>
                  <td>{r.courseCode}</td>
                  <td>{r.courseName}</td>
                  {role === "teacher" && <td>{r.studentName}</td>}
                  <td>{r.marks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Results;

