import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from "./services/studentService";

function App() {
  // Main application data and screen states
  const [students, setStudents] = useState([]);
  const [screen, setScreen] = useState("list");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [error, setError] = useState("");

  // Load records only when the user clicks the Load Students button
  async function handleLoadStudents() {
    try {
      setError("");
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      setError(error.message + " Make sure JSON Server is running.");
    }
  }

  async function handleAddStudent(studentData) {
    try {
      setError("");
      await addStudent(studentData);
      alert("Student added successfully! Click Load Students to refresh the list.");
      setScreen("list");
    } catch (error) {
      setError(error.message);
    }
  }

  async function handleUpdateStudent(studentData) {
    try {
      setError("");
      await updateStudent(selectedStudent.id, studentData);
      alert("Student updated successfully! Click Load Students to refresh the list.");
      setSelectedStudent(null);
      setScreen("list");
    } catch (error) {
      setError(error.message);
    }
  }

  async function handleDeleteStudent(student) {
    const confirmed = window.confirm(`Are you sure you want to delete ${student.name}?`);
    if (!confirmed) return;

    try {
      setError("");
      await deleteStudent(student.id);
      alert("Student deleted successfully! Click Load Students to refresh the list.");
      // The displayed list stays unchanged until Load Students is clicked again.
    } catch (error) {
      setError(error.message);
    }
  }

  function openEditForm(student) {
    setSelectedStudent(student);
    setScreen("edit");
  }

  function openAddForm() {
    setSelectedStudent(null);
    setScreen("add");
  }

  return (
    <main className="app-shell">
      <header className="hero">
        <div className="hero-mark">SR</div>
        <div>
          <p className="eyebrow">STUDENT MANAGEMENT</p>
          <h1>Student Result Manager</h1>
          <p className="hero-subtitle">Add, view and manage student academic records.</p>
        </div>
      </header>

      {error && <div className="error-message">{error}</div>}

      {screen === "list" && (
        <StudentList
          students={students}
          onLoad={handleLoadStudents}
          onAdd={openAddForm}
          onEdit={openEditForm}
          onDelete={handleDeleteStudent}
          onView={(student) => {
            setSelectedStudent(student);
            setScreen("details");
          }}
        />
      )}

      {screen === "add" && (
        <StudentForm onSubmit={handleAddStudent} onCancel={() => setScreen("list")} />
      )}

      {screen === "edit" && selectedStudent && (
        <StudentForm
          key={selectedStudent.id}
          student={selectedStudent}
          onSubmit={handleUpdateStudent}
          onCancel={() => setScreen("list")}
        />
      )}

      {screen === "details" && selectedStudent && (
        <StudentDetails student={selectedStudent} onBack={() => setScreen("list")} />
      )}

      <footer>Student Result Manager · React + JSON Server</footer>
    </main>
  );
}

export default App;
