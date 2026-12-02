// Q2 – Update the remaining count and warn as the limit approaches.
const messageArea = document.querySelector("#message");
const counter = document.querySelector("#counter");
const resetButton = document.querySelector("#resetButton");
const maximumCharacters = 100;

function updateCounter() {
  const remainingCharacters = maximumCharacters - messageArea.value.length;
  counter.textContent = `${remainingCharacters} characters remaining`;
  counter.classList.toggle("warning", remainingCharacters <= 20 && remainingCharacters > 0);
  counter.classList.toggle("danger", remainingCharacters === 0);
}

messageArea.addEventListener("beforeinput", (event) => {
  // Prevent an insertion that would make the value exceed the maximum.
  const isInsertion = event.inputType.startsWith("insert");
  const selectedLength = messageArea.value.slice(
    messageArea.selectionStart,
    messageArea.selectionEnd
  ).length;
  const incomingLength = event.data ? event.data.length : 1;

  if (isInsertion && messageArea.value.length - selectedLength + incomingLength > maximumCharacters) {
    event.preventDefault();
  }
});

messageArea.addEventListener("input", updateCounter);

resetButton.addEventListener("click", () => {
  messageArea.value = "";
  updateCounter();
  messageArea.focus();
});

updateCounter();
