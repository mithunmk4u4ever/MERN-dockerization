// src/components/AddStudent.jsx
import { useState } from "react";
import axios from "axios";
import "./styles.css";

export default function AddStudent({ refresh }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    email: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/students/add", form);
    setForm({ name: "", age: "", email: "" });
    refresh(); // reload list
  };

  return (
    <div className="card">
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}