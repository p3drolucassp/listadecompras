const addBtn = document.getElementById("addBtn");
const input = document.getElementById("itemInput");
const list = document.getElementById("itemList");
const alertBox = document.getElementById("alert");

// Adicionar item
addBtn.addEventListener("click", () => {
  const text = input.value.trim();

  if (text === "") {
    alert("Digite um item válido!");
    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
    <input type="checkbox">
    <span>${text}</span>
    <button class="remove-btn">Lixeira</button>
  `;

  list.appendChild(li);
  input.value = "";

  addEvents(li);
});

// Adicionar eventos aos itens
function addEvents(li) {
  const checkbox = li.querySelector("input");
  const removeBtn = li.querySelector(".remove-btn");

  // Marcar como concluído
  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed");
  });

  // Remover item
  removeBtn.addEventListener("click", () => {
    li.remove();
    showAlert();
  });
}

// Aplicar eventos nos itens iniciais
document.querySelectorAll("#itemList li").forEach(addEvents);

// Alerta
function showAlert() {
  alertBox.style.display = "block";

  setTimeout(() => {
    alertBox.style.display = "none";
  }, 2000);
}