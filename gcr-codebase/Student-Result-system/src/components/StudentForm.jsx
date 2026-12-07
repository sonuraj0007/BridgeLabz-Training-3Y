import React, { useState } from "react";

function StudentForm({ student, onSubmit, onCancel }) {
  const [name, setName] = useState(student ? student.name : "");
  const [section, setSection] = useState(student ? student.section : "");
  const [marks, setMarks] = useState(student ? String(student.marks) : "");
  const [grade, setGrade] = useState(student ? student.grade : "");

  function handleSubmit(event) {
    event.preventDefault();
    const studentData = {
      name: name.trim(),
      section: section.trim().toUpperCase(),
      marks: Number(marks),
      grade: grade.trim().toUpperCase()
    };
    onSubmit(studentData);
  }

  return (
    <section className="panel form-panel">
      <h2>{student ? "Edit Student" : "Add Student"}</h2>
      <p className="muted">Enter the student's result information.</p>
      <form onSubmit={handleSubmit}>
        <label>
          Student Name
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter full name" required />
        </label>
        <label>
          Section
          <input value={section} onChange={(event) => setSection(event.target.value)} placeholder="Example: A" required />
        </label>
        <label>
          Marks (0–100)
          <input type="number" min="0" max="100" value={marks} onChange={(event) => setMarks(event.target.value)} placeholder="Enter marks" required />
        </label>
        <label>
          Grade
          <input value={grade} onChange={(event) => setGrade(event.target.value)} placeholder="Example: A" required />
        </label>
        <div className="actions form-actions">
          <button type="submit">{student ? "Save Changes" : "Add Student"}</button>
          <button type="button" className="secondary" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
