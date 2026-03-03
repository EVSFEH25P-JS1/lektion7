const modalContainer = document.getElementById("create-todo-modal");
const modal = document.querySelector("#create-todo-modal > div");
const openModalBtn = document.getElementById("open-modal-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const form = document.querySelector("form");
const titleInput = document.getElementById("title-input");
const deadlineInput = document.getElementById("deadline-input");
const tableBody = document.querySelector("tbody");

// I denna array kommer vi lagra alla skapade todos
const todos = loadTodosFromStorage();

function saveTodosToStorage() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodosFromStorage() {
  const todosJson = localStorage.getItem("todos");
  if (todosJson === null) return [];
  return JSON.parse(todosJson);
}

class Todo {
  constructor(title, deadline) {
    this.title = title;
    this.deadline = deadline;
    this.completed = false;
  }
}

// Lägg till listener för att öppna modal
openModalBtn.addEventListener("click", () => {
  showModal();
});

// Lägg till listener för att stänga modal
closeModalBtn.addEventListener("click", () => {
  closeModal();
});

// Stäng modal när vi klickar utanför modalen (måste kombineras med nästa event listener)
modalContainer.addEventListener("click", () => {
  closeModal();
});

// Förhindra modal från att stängas om vi klickar innanför modal
modal.addEventListener("click", (event) => {
  event.stopPropagation();
});

// Sträng modal när vi trycker på 'Escape'.
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (isModalOpen()) {
      closeModal();
    }
  }
});

function showModal() {
  // 'show' klassen kommer att visa modalen genom CSS
  modalContainer.classList.add("show");
}

function closeModal() {
  // Ta bort 'show' klassen för att gömma modalen igen
  modalContainer.classList.remove("show");
}

function isModalOpen() {
  return modalContainer.classList.contains("show");
}

form.addEventListener("submit", (event) => {
  // Förhindra formulär från att ladda om hela sidan (det är default beteende hos formulär)
  event.preventDefault();

  // Hämta ut text värden/input från input fälten
  const title = titleInput.value;
  const deadlineStr = deadlineInput.value;

  if (deadlineStr.length === 0) {
    return;
  }

  // Skapa todo och lagra i array
  const deadline = new Date(deadlineStr);
  const todo = new Todo(title, deadline);
  todos.push(todo);
  saveTodosToStorage();

  // Reset formuläret till tomma värden
  titleInput.value = "";
  deadlineInput.value = "";
  closeModal();

  // Uppdatera tabell med ny todo
  renderTodos(tableBody, todos);
});

function renderTodos(tableBody, todos) {
  tableBody.textContent = "";

  for (const todo of todos) {
    const tr = document.createElement("tr");
    const titleTd = document.createElement("td");
    const completedTd = document.createElement("td");
    const deadlineTd = document.createElement("td");
    const actionsTd = document.createElement("td");

    titleTd.textContent = todo.title;
    completedTd.textContent = todo.completed ? "Yes" : "No";
    deadlineTd.textContent = todo.deadline.toLocaleString();

    const removeBtn = document.createElement("button");
    const markCompletedBtn = document.createElement("button");

    removeBtn.textContent = "Remove";
    markCompletedBtn.textContent = "Mark Completed";

    // Radera todo från array och uppdatera tabell
    removeBtn.addEventListener("click", () => {
      const todoIndex = todos.findIndex((all) => all === todo);
      if (todoIndex !== -1) {
        todos.splice(todoIndex, 1);
        saveTodosToStorage();
        renderTodos(tableBody, todos);
      }
    });

    // Markera en todo som avklarad och uppdatera tabell
    markCompletedBtn.addEventListener("click", () => {
      todo.completed = true;
      saveTodosToStorage();
      renderTodos(tableBody, todos);
    });

    actionsTd.append(removeBtn, markCompletedBtn);

    tr.append(titleTd, completedTd, deadlineTd, actionsTd);

    tableBody.append(tr);
  }
}

renderTodos(tableBody, todos);
