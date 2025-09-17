// main.js - entry point

import { renderTasks } from "./render.js";
import { saveTasks, loadTasks } from "./storage.js";
import { initDragDrop } from "./dragdrop.js";

const form = document.getElementById("task-form");
let tasks = loadTasks();

// Initial render
renderTasks(tasks);
initDragDrop();

// Add task
form.addEventListener("submit", e => {
  e.preventDefault();
  const title = document.getElementById("task-title").value;
  const desc = document.getElementById("task-desc").value;

  const newTask = {
    id: Date.now(),
    title,
    desc,
    status: "todo"
  };

  tasks.push(newTask);
  renderTasks(tasks);
  initDragDrop();
  saveTasks(tasks);

  form.reset();
});
