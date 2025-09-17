// render.js - handles rendering tasks

import { createEl } from "./utils.js";
import { saveTasks } from "./storage.js";

export function renderTasks(tasks) {
  // Clear all lists
  ["todo", "inprogress", "done"].forEach(id => {
    document.getElementById(id).innerHTML = "";
  });

  tasks.forEach(task => {
    const card = createEl("div", "task");
    card.draggable = true;
    card.dataset.id = task.id;

    const title = createEl("h4", "", task.title);
    const desc = createEl("p", "", task.desc);

    card.append(title, desc);

    document.getElementById(task.status).appendChild(card);
  });

  saveTasks(tasks);
}
