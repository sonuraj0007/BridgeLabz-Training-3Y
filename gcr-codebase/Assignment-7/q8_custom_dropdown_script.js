// Q8 – Capture-phase document listener closes the menu before bubbling handlers.
const customDropdown = document.querySelector("#customDropdown");
const dropdownButton = document.querySelector("#dropdownButton");
const dropdownOptions = document.querySelector("#dropdownOptions");

function closeDropdown() {
  dropdownOptions.hidden = true;
  dropdownButton.setAttribute("aria-expanded", "false");
}

// Capture phase lets the outside-click handler observe the click early.
document.addEventListener("click", (event) => {
  if (!customDropdown.contains(event.target)) closeDropdown();
}, true);

dropdownButton.addEventListener("click", () => {
  dropdownOptions.hidden = !dropdownOptions.hidden;
  dropdownButton.setAttribute("aria-expanded", String(!dropdownOptions.hidden));
});

dropdownOptions.addEventListener("click", (event) => {
  const selectedOption = event.target.closest("button[data-value]");
  if (!selectedOption) return;

  dropdownButton.textContent = `${selectedOption.dataset.value} ▾`;
  closeDropdown();
});
