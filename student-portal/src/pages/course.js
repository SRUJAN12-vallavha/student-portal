import React from "react";
import "../App.css";

const coursesData = [
  { code: "CSE101", name: "Computer Science Basics", instructor: "Jane Smith", students: ["John Doe","Alice Brown"] },
  { code: "MAT101", name: "Mathematics I", instructor: "Robert Johnson", students: ["John Doe"] },
  { code: "PHY101", name: "Physics I", instructor: "Robert Johnson", students: ["Alice Brown"] }
];

function Courses() {
  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>Courses</h2>
        <table className="courses-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Instructor</th>
              <th>Students</th>
            </tr>
          </thead>
          <tbody>
            {coursesData.map((c,index)=>(
              <tr key={index}>
                <td>{c.code}</td>
                <td>{c.name}</td>
                <td>{c.instructor}</td>
                <td>{c.students.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Courses;
