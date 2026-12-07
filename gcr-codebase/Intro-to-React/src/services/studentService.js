const API_URL = "http://localhost:3001/students";

// Get all students
export async function getStudents() {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error("Could not load students.");
  return response.json();
}

// Add a student
export async function addStudent(student) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
  if (!response.ok) throw new Error("Could not add student.");
  return response.json();
}

// Update an existing student
export async function updateStudent(id, student) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
  if (!response.ok) throw new Error("Could not update student.");
  return response.json();
}

// Delete a student
export async function deleteStudent(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
  if (!response.ok) throw new Error("Could not delete student.");
  return true;
}
