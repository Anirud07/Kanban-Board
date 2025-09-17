// dragdrop.js - drag & drop handling

import { renderTasks } from "./render.js";
import { loadTasks, saveTasks } from "./storage.js";

let draggedId = null;

export function initDragDrop() {
  document.querySelectorAll(".task").forEach(task => {
    task.addEventListener("dragstart", e => {
      draggedId = task.dataset.id;
    });
  });

  document.querySelectorAll(".task-list").forEach(list => {
    list.addEventListener("dragover", e => {
      e.preventDefault();
      list.classList.add("dragover");
    });

    list.addEventListener("dragleave", () => {
      list.classList.remove("dragover");
    });

    list.addEventListener("drop", () => {
      list.classList.remove("dragover");
      const tasks = loadTasks();
      const task = tasks.find(t => t.id == draggedId);
      task.status = list.id;
      renderTasks(tasks);
      initDragDrop(); // rebind events
      saveTasks(tasks);
    });
  });
}
