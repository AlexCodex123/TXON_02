// ---- 1. Grab elements from the page ----
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const errorMsg = document.getElementById("error");
const emptyMsg = document.getElementById("empty");
const countMsg = document.getElementById("count");

// ---- 2. State: load saved tasks, or start with an empty array ----
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks)); // localStorage only stores text
}

// ---- 3. Render: rebuild the list from the tasks array ----
function render() {
  list.innerHTML = "";
  tasks.forEach((task) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("done");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const text = document.createElement("span");
    text.textContent = task.text; // textContent is safe against injected HTML
    text.addEventListener("click", () => toggleTask(task.id));

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.className = "delete";
    del.addEventListener("click", () => deleteTask(task.id));

    li.append(checkbox, text, del);
    list.appendChild(li);
  });

  const remaining = tasks.filter((t) => !t.completed).length;
  countMsg.textContent = tasks.length ? `${remaining} of ${tasks.length} tasks left` : "";
  emptyMsg.classList.toggle("hidden", tasks.length > 0);
}

// ---- 4. CRUD operations ----
function addTask(text) {
  tasks.push({ id: Date.now(), text, completed: false });
  saveTasks();
  render();
}

function toggleTask(id) {
  tasks = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  render();
}

// ---- 5. Events ----
form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop the page from reloading
  const text = input.value.trim();
  if (!text) {
    errorMsg.textContent = "Please type a task before adding.";
    return;
  }
  errorMsg.textContent = "";
  addTask(text);
  input.value = "";
  input.focus();
});

render(); // show saved tasks on page load
