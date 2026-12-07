$(document).ready(function () {
  // Choose a greeting according to the visitor's local time.
  const hour = new Date().getHours();
  let greeting = "Good Evening";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 17) {
    greeting = "Good Afternoon";
  }

  $("#greeting").text(greeting + ", welcome to our website!");

  const quotes = [
    "Believe in yourself and keep moving forward.",
    "Small steps every day lead to big results.",
    "Your effort today builds your success tomorrow.",
    "Stay curious, work hard, and never give up.",
    "Every expert was once a beginner."
  ];

  $("#changeGreeting").on("click", function () {
    const quote = quotes[Math.floor(Math.random() * quotes.length)];
    $("#greeting").text(quote);
  });

  $("#toggleWelcome").on("click", function () {
    $("#welcomeMessage").toggle();
  });

  // Clicking the greeting displays a friendly alert.
  $("#greeting").on("click", function () {
    alert("Thanks for visiting our website!");
  });
});