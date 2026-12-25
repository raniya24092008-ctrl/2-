const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list");
let todos = JSON.parse(localStorage.getItem("todos") || "[]");

function save() { localStorage.setItem("todos", JSON.stringify(todos)); }

function render() {
  list.innerHTML = "";
  todos.forEach((todo, i) => {
    const li = document.createElement("li");
    li.className = todo.done ? "done" : "";
    li.dataset.index = i;
    const span = document.createElement("span");
    span.textContent = todo.text;
    const del = document.createElement("button");
    del.className = "del";
    del.textContent = "×";
    li.append(span, del);
    list.append(li);
  });
  save();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  todos.push({ text, done: false });
  input.value = "";
  render();
});

list.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  const i = Number(li.dataset.index);
  if (e.target.classList.contains("del")) todos.splice(i, 1);
  else todos[i].done = !todos[i].done;
  render();
});

render();

function applyTheme() {
  const dark = localStorage.getItem("theme") === "dark";
  document.body.classList.toggle("dark", dark);
  document.querySelector(".theme").textContent = dark ? "Светлая тема" : "Тёмная тема";
}

function toggleTheme() {
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "light" : "dark");
  applyTheme();
}

applyTheme();