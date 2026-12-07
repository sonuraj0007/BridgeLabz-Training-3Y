import React from "react";

function StudentDetails({ student, onBack }) {
  return (
    <section className="panel details-panel">
      <h2>Student Result Details</h2>
      <p className="muted">Complete information for this student.</p>
      <div className="details-grid">
        <div><span>Student Name</span><strong>{student.name}</strong></div>
        <div><span>Section</span><strong>{student.section}</strong></div>
        <div><span>Marks</span><strong>{student.marks} / 100</strong></div>
        <div><span>Grade</span><strong className="grade large">{student.grade}</strong></div>
        <div><span>Student ID</span><strong>{student.id}</strong></div>
      </div>
      <button className="secondary" onClick={onBack}>Back to Students</button>
    </section>
  );
}

export default StudentDetails;
