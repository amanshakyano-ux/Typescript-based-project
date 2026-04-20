"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
renderTasks();
function handleTask(e) {
    e.preventDefault();
    const taskInput = document.getElementById("task");
    const dateInput = document.getElementById("date");
    const taskName = taskInput.value.trim();
    const dueDate = dateInput.value;
    if (!taskName)
        return;
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    const newTask = {
        name: taskName,
        date: dueDate,
        completed: false
    };
    tasks.push(newTask);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    taskInput.value = "";
    dateInput.value = "";
    renderTasks();
}
function renderTasks() {
    console.log("render running");
    const list = document.getElementById("taskList");
    list.innerHTML = "";
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        const span = document.createElement("span");
        span.textContent = `${task.name} (${task.date})`;
        if (task.completed)
            span.style.textDecoration = "line-through";
        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        checkbox.addEventListener("change", () => {
            if (!tasks[index])
                return;
            tasks[index].completed = checkbox.checked;
            localStorage.setItem("tasks", JSON.stringify(tasks));
            renderTasks();
        });
        delBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            renderTasks();
        });
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(delBtn);
        list.appendChild(li);
    });
}
renderTasks();
//# sourceMappingURL=index.js.map