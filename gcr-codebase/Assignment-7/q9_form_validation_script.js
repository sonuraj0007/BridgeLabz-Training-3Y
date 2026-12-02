// Q9 – Prevent submission, show inline errors, and clear errors as fields are fixed.
const signupForm = document.querySelector("#signupForm");
const successMessage = document.querySelector("#successMessage");

const fields = {
  name: document.querySelector("#name"),
  email: document.querySelector("#email"),
  password: document.querySelector("#password")
};

const errorElements = {
  name: document.querySelector("#nameError"),
  email: document.querySelector("#emailError"),
  password: document.querySelector("#passwordError")
};

function validateField(fieldName) {
  const field = fields[fieldName];
  const fieldValue = field.value.trim();
  let errorMessage = "";

  if (fieldName === "name" && !fieldValue) {
    errorMessage = "Name is required.";
  } else if (fieldName === "email" && !fieldValue) {
    errorMessage = "Email is required.";
  } else if (fieldName === "email" && !fieldValue.includes("@")) {
    errorMessage = "Email must contain @.";
  } else if (fieldName === "password" && fieldValue.length < 6) {
    errorMessage = "Password must be at least 6 characters.";
  }

  errorElements[fieldName].textContent = errorMessage;
  return errorMessage === "";
}

signupForm.addEventListener("submit", (event) => {
  // Stop the browser's normal form navigation/submission.
  event.preventDefault();
  const isFormValid = Object.keys(fields).map(validateField).every(Boolean);

  if (isFormValid) {
    successMessage.textContent = "Form Submitted Successfully";
    signupForm.reset();
  } else {
    successMessage.textContent = "";
  }
});

// Revalidate a field as the user types so its error disappears when corrected.
Object.entries(fields).forEach(([fieldName, field]) => {
  field.addEventListener("input", () => {
    validateField(fieldName);
    successMessage.textContent = "";
  });
});
