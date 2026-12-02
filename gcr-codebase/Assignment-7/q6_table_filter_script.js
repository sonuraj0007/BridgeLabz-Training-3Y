// Q6 – Filter rows on every input event, ignoring letter case.
const searchInput = document.querySelector("#searchInput");
const studentRows = [...document.querySelectorAll("#studentRows tr")];
const emptyMessage = document.querySelector("#emptyMessage");

searchInput.addEventListener("input", () => {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleRowCount = 0;

  studentRows.forEach((row) => {
    const rowText = row.textContent.toLowerCase();
    const matchesSearch = rowText.includes(searchTerm);
    row.hidden = !matchesSearch;
    if (matchesSearch) visibleRowCount++;
  });

  emptyMessage.hidden = visibleRowCount !== 0;
});
