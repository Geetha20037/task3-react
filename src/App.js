import React, { useState } from "react";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showList, setShowList] = useState(true);

  const students = [
    { id: 1, name: "Geetha", course: "React JS" },
    { id: 2, name: "Arjun", course: "Node JS" },
    { id: 3, name: "Harini", course: "MongoDB" },
    { id: 4, name: "Priya", course: "Express JS" },
    { id: 5, name: "Kamal", course: "JavaScript" },
  ];

  return (
    <div className="container">
      <h1>Conditional & List Rendering</h1>

      {/* Conditional Rendering */}
      <div className="card">
        <h2>Conditional Rendering</h2>

        {isLoggedIn ? (
          <p className="success">Welcome Back, User!</p>
        ) : (
          <p className="danger">Please Login to Continue</p>
        )}

        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
          {isLoggedIn ? "Logout" : "Login"}
        </button>
      </div>

      {/* Toggle Section */}
      <div className="card">
        <h2>Show / Hide List</h2>

        <button onClick={() => setShowList(!showList)}>
          {showList ? "Hide Students" : "Show Students"}
        </button>
      </div>

      {/* List Rendering */}
      {showList && (
        <div className="list-container">
          <h2>Student List</h2>

          <div className="grid">
            {students.map((student) => (
              <div className="student-card" key={student.id}>
                <h3>{student.name}</h3>
                <p>{student.course}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;