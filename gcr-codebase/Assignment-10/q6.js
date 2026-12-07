const API = "http://localhost:3006/users";
const form = document.getElementById("registerForm");
const message = document.getElementById("message");

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;

  message.textContent = "Checking email...";
  message.style.color = "#444";

  try {
    // Check for an existing email before sending the POST request.
    const check = await axios.get(API, { params: { email: email } });
    if (check.data.length > 0) {
      message.textContent = "Email already registered.";
      message.style.color = "red";
      return;
    }

    await axios.post(API, { name: name, email: email, password: password });
    message.textContent = "Registration successful!";
    message.style.color = "green";
    form.reset();
  } catch (error) {
    message.textContent = "Registration failed. Check that JSON Server is running.";
    message.style.color = "red";
  }
});