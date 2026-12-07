const API = "http://localhost:3002/employees";
const list = document.getElementById("employees");
const message = document.getElementById("message");

function renderEmployees(employees) {
  list.innerHTML = "";
  employees.forEach(function (employee) {
    const row = document.createElement("article");
    row.className = "employee";
    row.innerHTML = `<span>${employee.name}</span>
      <span class="status ${employee.status}">${employee.status}</span>
      <button type="button">${employee.status === "active" ? "Set Inactive" : "Set Active"}</button>`;
    row.querySelector("button").addEventListener("click", function () {
      toggleStatus(employee, row);
    });
    list.appendChild(row);
  });
}

function toggleStatus(employee, row) {
  const oldStatus = employee.status;
  const newStatus = oldStatus === "active" ? "inactive" : "active";
  const statusSpan = row.querySelector(".status");
  const button = row.querySelector("button");

  // Optimistically update the UI before the PATCH request completes.
  employee.status = newStatus;
  statusSpan.textContent = newStatus;
  statusSpan.className = "status " + newStatus;
  button.textContent = newStatus === "active" ? "Set Inactive" : "Set Active";
  message.textContent = "";

  const xhr = new XMLHttpRequest();
  xhr.open("PATCH", `${API}/${employee.id}`);
  xhr.setRequestHeader("Content-Type", "application/json");
  xhr.onload = function () {
    if (xhr.status < 200 || xhr.status >= 300) revert();
  };
  xhr.onerror = revert;

  function revert() {
    // Revert the optimistic UI update if the server rejects the request.
    employee.status = oldStatus;
    statusSpan.textContent = oldStatus;
    statusSpan.className = "status " + oldStatus;
    button.textContent = oldStatus === "active" ? "Set Inactive" : "Set Active";
    message.textContent = "Update failed. The employee status was restored.";
  }

  xhr.send(JSON.stringify({ status: newStatus }));
}

const xhr = new XMLHttpRequest();
xhr.open("GET", API);
xhr.onload = function () {
  if (xhr.status >= 200 && xhr.status < 300) {
    renderEmployees(JSON.parse(xhr.responseText));
  } else {
    message.textContent = "Could not load employees.";
  }
};
xhr.onerror = function () { message.textContent = "Network error while loading employees."; };
xhr.send();