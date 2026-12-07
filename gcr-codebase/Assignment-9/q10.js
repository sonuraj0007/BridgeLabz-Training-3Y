$(document).ready(function () {
  // Demo list for email uniqueness. In a real app, check uniqueness on the server.
  const registeredEmails = ["student@example.com", "admin@example.com"];

  function setFieldState($field, isValid) {
    // Use .css() to show invalid fields with a red border.
    $field.toggleClass("invalid", !isValid)
      .toggleClass("valid", isValid)
      .css("border-color", isValid ? "green" : "red");
  }

  $("#registrationForm").on("submit", function (event) {
    event.preventDefault();

    const name = $("#name").val().trim();
    const email = $("#email").val().trim();
    const password = $("#password").val();

    const nameValid = name.length > 0;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailValid = emailPattern.test(email) &&
      !registeredEmails.includes(email.toLowerCase());
    const passwordValid = password.length >= 8;

    setFieldState($("#name"), nameValid);
    setFieldState($("#email"), emailValid);
    setFieldState($("#password"), passwordValid);

    if (!nameValid) {
      $("#message").text("Please enter your name.").css("color", "red");
    } else if (!emailPattern.test(email)) {
      $("#message").text("Please enter a valid email address.").css("color", "red");
    } else if (!emailValid) {
      $("#message").text("This email address is already registered.").css("color", "red");
    } else if (!passwordValid) {
      $("#message").text("Password must contain at least 8 characters.").css("color", "red");
    } else {
      $("#message").text("Registration successful!").css("color", "green");
      // Add the email to the local demo list to demonstrate uniqueness.
      registeredEmails.push(email.toLowerCase());
      this.reset();
      $("#registrationForm input").removeClass("valid invalid").css("border-color", "");
    }
  });
});