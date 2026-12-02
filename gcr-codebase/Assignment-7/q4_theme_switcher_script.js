// Q4 – Use setAttribute() to update both the theme class and data-theme.
const themeButtons = document.querySelector(".theme-buttons");
const themeStatus = document.querySelector("#currentTheme");

function applyTheme(themeName) {
  document.body.setAttribute("class", `${themeName}-theme`);
  document.body.setAttribute("data-theme", themeName);
  themeStatus.textContent = `Current theme: ${themeName}`;
}

themeButtons.addEventListener("click", (event) => {
  const selectedButton = event.target.closest("button[data-theme]");
  if (!selectedButton) return;
  applyTheme(selectedButton.getAttribute("data-theme"));
});

// Apply the initial theme through the same attribute-based function.
applyTheme(document.body.getAttribute("data-theme") || "light");
