import React from "react";

function StudentList({ students, onLoad, onAdd, onEdit, onDelete, onView }) {
  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <h2>Student Records</h2>
          <p className="muted">Load and manage student results.</p>
        </div>
        <div className="actions">
          <button className="secondary" onClick={onLoad}>Load Students</button>
          <button onClick={onAdd}>Add Student</button>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="empty">No student records loaded. Click “Load Students”.</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Section</th>
                <th>Marks</th>
                <th>Grade</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.section}</td>
                  <td>{student.marks}</td>
                  <td><span className="grade">{student.grade}</span></td>
                  <td>
                    <div className="table-actions">
                      <button className="small secondary" onClick={() => onView(student)}>View</button>
                      <button className="small" onClick={() => onEdit(student)}>Edit</button>
                      <button className="small danger" onClick={() => onDelete(student)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentList;
