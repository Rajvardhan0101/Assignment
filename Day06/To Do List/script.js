const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-task-btn");
const totalTasks = document.getElementById("total-tasks");
const completedTasks = document.getElementById("completed-tasks");
const taskList = document.getElementById("task-list");

addBtn.addEventListener("click", () => {
  const task = input.value.trim();

  if (task === "") {
    alert("Please enter a task");
    input.focus();
    return;
  }

  const taskItem = document.createElement("li");
  taskItem.className =
    "task-item d-flex align-items-center gap-3 border rounded-3 p-3 bg-white";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "chkBox form-check-input fs-5 mt-0 flex-shrink-0";
  checkbox.setAttribute("aria-label", `Mark ${task} as completed`);

  const taskText = document.createElement("span");
  taskText.textContent = task;
  taskText.className = "flex-grow-1 fw-semibold text-break";

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn btn-danger btn-sm";
  deleteBtn.innerHTML = '<i class="bi bi-trash"></i>';
  deleteBtn.setAttribute("aria-label", `Delete ${task}`);

  taskItem.appendChild(checkbox);
  taskItem.appendChild(taskText);
  taskItem.appendChild(deleteBtn);

  taskList.appendChild(taskItem);

  deleteBtn.addEventListener("click", () => {
    taskItem.remove();
    updateTaskStats();
  });

  checkbox.addEventListener("change", () => {
    taskText.classList.toggle("text-decoration-line-through", checkbox.checked);
    taskItem.classList.toggle("bg-success-subtle", checkbox.checked);
    taskItem.classList.toggle("bg-white", !checkbox.checked);

    updateTaskStats();
  });

  input.value = "";
  input.focus();

  updateTaskStats();
});

function updateTaskStats() {
  totalTasks.textContent = taskList.querySelectorAll(".chkBox").length;
  completedTasks.textContent =
    taskList.querySelectorAll(".chkBox:checked").length;
}

updateTaskStats();
