import React, { useState } from "react";
import "./AttendanceTracker.css";

const initialStudents = [
  { id: 1, name: "Alice", status: "" },
  { id: 2, name: "Bob", status: "" },
  { id: 3, name: "Charlie", status: "" },
];

export default function AttendanceTracker() {
  const [students, setStudents] = useState(initialStudents);

  const markAttendance = (id, status) => {
    const updated = students.map((s) =>
      s.id === id ? { ...s, status } : s
    );
    setStudents(updated);
  };

  return (
    <div className="container">
      <h1>Attendance Register</h1>
      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Present</th>
            <th>Absent</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>
                <button
                  className="attendance-btn present"
                  onClick={() => markAttendance(student.id, "Present")}
                >
                  Present
                </button>
              </td>
              <td>
                <button
                  className="attendance-btn absent"
                  onClick={() => markAttendance(student.id, "Absent")}
                >
                  Absent
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
