// Q3 – Show one form step at a time and validate before moving forward.
const steps = [...document.querySelectorAll(".step")];
const backButton = document.querySelector("#backButton");
const nextButton = document.querySelector("#nextButton");
const registrationForm = document.querySelector("#registrationForm");
const summary = document.querySelector("#summary");
let currentStep = 0;

function showStep(stepIndex) {
  steps.forEach((step, index) => {
    step.hidden = index !== stepIndex;
    step.classList.toggle("active", index === stepIndex);
  });
  backButton.disabled = stepIndex === 0;
  nextButton.textContent = stepIndex === steps.length - 1 ? "Submit" : "Next";
}

function validateCurrentStep() {
  const currentInput = steps[currentStep].querySelector("input");
  const errorElement = steps[currentStep].querySelector(".error");
  currentInput.value = currentInput.value.trim();

  if (!currentInput.checkValidity()) {
    errorElement.textContent = currentInput.validationMessage || "Please enter a valid value.";
    currentInput.focus();
    return false;
  }

  errorElement.textContent = "";
  return true;
}

nextButton.addEventListener("click", () => {
  if (!validateCurrentStep()) return;

  if (currentStep < steps.length - 1) {
    currentStep++;
    showStep(currentStep);
  } else {
    // Do not display the password in the summary.
    document.querySelector("#summaryName").textContent =
      `Name: ${document.querySelector("#fullName").value}`;
    document.querySelector("#summaryEmail").textContent =
      `Email: ${document.querySelector("#email").value}`;
    registrationForm.hidden = true;
    summary.hidden = false;
  }
});

backButton.addEventListener("click", () => {
  if (currentStep > 0) {
    currentStep--;
    showStep(currentStep);
  }
});

// Clear the current step's validation message as the user corrects the input.
registrationForm.addEventListener("input", (event) => {
  const errorElement = event.target.parentElement.querySelector(".error");
  if (errorElement && event.target.checkValidity()) errorElement.textContent = "";
});

showStep(currentStep);
