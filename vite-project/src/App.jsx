// src/App.jsx
import { useState } from "react";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";
import "./components/styles.css";

function App() {
  const [refresh, setRefresh] = useState(false);

  const triggerRefresh = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="container">
      <h1>🎓 Student Manager</h1>
      <AddStudent refresh={triggerRefresh} />
      <StudentList refreshTrigger={refresh} />
    </div>
  );
}

export default App;