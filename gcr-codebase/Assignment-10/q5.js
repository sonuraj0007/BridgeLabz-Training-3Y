const API = "http://localhost:3005/timetable";
const daySelect = document.getElementById("day");

async function loadTimetable(day) {
  const message = document.getElementById("message");
  const schedule = document.getElementById("schedule");
  message.textContent = "Loading timetable...";
  schedule.innerHTML = "";

  try {
    // The selected weekday is sent as a query parameter to JSON Server.
    const response = await fetch(`${API}?day=${encodeURIComponent(day)}`);
    if (!response.ok) throw new Error("Request failed");
    const classes = await response.json();

    if (classes.length === 0) {
      message.textContent = "No classes today.";
      return;
    }

    message.textContent = "";
    const table = document.createElement("table");
    table.innerHTML = "<thead><tr><th>Subject</th><th>Faculty</th><th>Time</th></tr></thead>";
    const body = document.createElement("tbody");
    classes.forEach(function (item) {
      const row = document.createElement("tr");
      [item.subject, item.faculty, item.time].forEach(function (value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      body.appendChild(row);
    });
    table.appendChild(body);
    schedule.appendChild(table);
  } catch (error) {
    message.textContent = "Unable to load timetable. Check JSON Server.";
  }
}

daySelect.addEventListener("change", function () { loadTimetable(this.value); });
loadTimetable(daySelect.value);