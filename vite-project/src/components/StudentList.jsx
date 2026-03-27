// src/components/StudentList.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import "./styles.css";

export default function StudentList({ refreshTrigger }) {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:5000/api/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, [refreshTrigger]);

  return (
    <div className="card">
      <h2>Student List</h2>
      {students.length === 0 ? (
        <p>No students found</p>
      ) : (
        <ul>
          {students.map((s, index) => (
            <li key={index}>
              <strong>{s.name}</strong>
              <span>{s.age} yrs</span>
              <span>{s.email}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}