// Q1 – Event delegation: one listener on the parent UL handles Edit/Delete.
const productForm = document.querySelector("#productForm");
const productInput = document.querySelector("#productInput");
const productList = document.querySelector("#productList");

function saveEditedItem(listItem, editInput) {
  const productName = editInput.value.trim();
  if (productName) {
    listItem.querySelector(".product-name").textContent = productName;
  }
  listItem.classList.remove("editing");
  editInput.remove();
  listItem.querySelector(".product-name").hidden = false;
  listItem.querySelector(".actions").hidden = false;
}

function startEditing(listItem) {
  if (listItem.classList.contains("editing")) return;

  const nameElement = listItem.querySelector(".product-name");
  const editInput = document.createElement("input");
  editInput.value = nameElement.textContent;
  editInput.className = "edit-input";

  nameElement.hidden = true;
  listItem.querySelector(".actions").hidden = true;
  listItem.insertBefore(editInput, nameElement);
  listItem.classList.add("editing");
  editInput.focus();
  editInput.select();

  // Save when Enter is pressed; Escape restores the previous name.
  editInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") saveEditedItem(listItem, editInput);
    if (event.key === "Escape") {
      editInput.value = nameElement.textContent;
      saveEditedItem(listItem, editInput);
    }
  });

  // Clicking outside this item automatically saves the current edit.
  function handleOutsideClick(event) {
    if (!listItem.contains(event.target)) {
      saveEditedItem(listItem, editInput);
      document.removeEventListener("click", handleOutsideClick, true);
    }
  }
  setTimeout(() => document.addEventListener("click", handleOutsideClick, true), 0);
}

productForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const productName = productInput.value.trim();
  if (!productName) return;

  const listItem = document.createElement("li");
  const nameElement = document.createElement("span");
  nameElement.className = "product-name";
  nameElement.textContent = productName;

  const actions = document.createElement("div");
  actions.className = "actions";
  actions.innerHTML = '<button type="button" data-action="edit">Edit</button><button type="button" data-action="delete">Delete</button>';

  listItem.append(nameElement, actions);
  productList.appendChild(listItem);
  productInput.value = "";
  productInput.focus();
});

// Event delegation: inspect the clicked button's data-action attribute.
productList.addEventListener("click", (event) => {
  const actionButton = event.target.closest("button[data-action]");
  if (!actionButton) return;

  const listItem = actionButton.closest("li");
  if (actionButton.dataset.action === "edit") startEditing(listItem);
  if (actionButton.dataset.action === "delete") listItem.remove();
});
