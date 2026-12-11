// Daily Tasks - To-Do List

const todoForm = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");
const taskSummary = document.getElementById("task-summary");
const clearCompletedButton = document.getElementById("clear-completed");

// Each task is stored as an object in this array.
let tasks = [];

// Display today's date in the header.
const today = new Date();
document.getElementById("today").textContent = today.toLocaleDateString(
  "en-US",
  { weekday: "short", month: "short", day: "numeric" }
);

// Add a task when the form is submitted.
todoForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskName = taskInput.value.trim();

  // Ignore empty input.
  if (taskName === "") {
    taskInput.focus();
    return;
  }

  const newTask = {
    id: Date.now(),
    text: taskName,
    completed: false
  };

  tasks.push(newTask);
  taskInput.value = "";
  taskInput.focus();

  renderTasks();
});

// Create and display the task elements.
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task) {
    const listItem = document.createElement("li");
    listItem.className = "task-item";

    if (task.completed) {
      listItem.classList.add("completed");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "complete-checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Mark task as complete");

    checkbox.addEventListener("change", function () {
      toggleTask(task.id);
    });

    const taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "×";
    deleteButton.setAttribute("aria-label", "Delete task");

    deleteButton.addEventListener("click", function () {
      deleteTask(task.id);
    });

    listItem.append(checkbox, taskText, deleteButton);
    taskList.appendChild(listItem);
  });

  updateSummary();
}

// Mark a task as complete or incomplete.
function toggleTask(taskId) {
  tasks = tasks.map(function (task) {
    if (task.id === taskId) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });

  renderTasks();
}

// Delete one task from the list.
function deleteTask(taskId) {
  tasks = tasks.filter(function (task) {
    return task.id !== taskId;
  });

  renderTasks();
}

// Delete all completed tasks.
clearCompletedButton.addEventListener("click", function () {
  tasks = tasks.filter(function (task) {
    return !task.completed;
  });

  renderTasks();
});

// Update the task count and empty-list message.
function updateSummary() {
  const remainingTasks = tasks.filter(function (task) {
    return !task.completed;
  }).length;

  taskSummary.textContent =
    remainingTasks + (remainingTasks === 1 ? " task remaining" : " tasks remaining");

  emptyMessage.hidden = tasks.length > 0;
}
