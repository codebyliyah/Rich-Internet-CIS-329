"use strict";

const boardName = "My Kanban Board";
let nextId = 1;
let tasks = [];

const savedTasks = localStorage.getItem("kanban-tasks");
if (savedTasks) {
    tasks = JSON.parse(savedTasks);
    if (tasks.length > 0) {
        nextId = Math.max(...tasks.map(t => t.id)) + 1;
    }
}

class Task {
    constructor(id, title, status = "To Do") {
        this.id = id;
        this.title = title;
        this.status = status;
    }

    updateStatus(newStatus) {
        this.status = newStatus;
        saveToLocalStorage(); // Auto-save on change
    }
}

const createTask = (title, status = "To Do") => {
    // Prevent empty task titles (Lab 2 Exercise)
    if (!title) return; 

    const task = new Task(nextId++, title, status);
    tasks.push(task);
    saveToLocalStorage();
    return task;
};

const filterTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status);
};

function saveToLocalStorage() {
    localStorage.setItem("kanban-tasks", JSON.stringify(tasks));
}

// Lab 2 & 4: Rendering Logic
const renderColumn = (status, columnSelector) => {
    const container = document.querySelector(columnSelector);
    container.innerHTML = "";

    filterTasksByStatus(status).forEach(task => {
        const taskDiv = document.createElement("div");
        taskDiv.classList.add("task");
        taskDiv.textContent = task.title;

        // Lab 4: Enable Draggable Attributes
        taskDiv.setAttribute("draggable", true);
        taskDiv.dataset.id = task.id;

        // Lab 3: Status Cycling on Click
        taskDiv.addEventListener("click", () => {
            cycleTaskStatus(task);
            renderTasks();
        });

        // Lab 4: Drag Events
        taskDiv.addEventListener("dragstart", (event) => {
            event.dataTransfer.setData("text/plain", task.id);
        });

        // Lab 3 Exercise: Double-click to delete
        taskDiv.addEventListener("dblclick", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveToLocalStorage();
            renderTasks();
        });

        container.appendChild(taskDiv);
    });
};

const renderTasks = () => {
    renderColumn("To Do", "#todo-column .task-container");
    renderColumn("In Progress", "#inprogress-column .task-container");
    renderColumn("Done", "#done-column .task-container");
};

const cycleTaskStatus = (task) => {
    if (task.status === "To Do") {
        task.updateStatus("In Progress");
    } else if (task.status === "In Progress") {
        task.updateStatus("Done");
    } else {
        task.updateStatus("To Do");
    }
};

document.getElementById("add-task-btn").addEventListener("click", () => {
    const input = document.getElementById("task-input");
    const title = input.value.trim();
    
    if (title !== "") {
        createTask(title);
        renderTasks();
        input.value = "";
    }
});

document.getElementById("task-input").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        document.getElementById("add-task-btn").click();
    }
});

document.querySelectorAll(".task-container").forEach(container => {
    container.addEventListener("dragover", (event) => {
        event.preventDefault();
        container.parentElement.classList.add("drag-over"); // Lab 4 Exercise 1: Highlight
    });

    container.addEventListener("dragleave", () => {
        container.parentElement.classList.remove("drag-over");
    });

    container.addEventListener("drop", (event) => {
        event.preventDefault();
        container.parentElement.classList.remove("drag-over");
        
        const taskId = Number(event.dataTransfer.getData("text/plain"));
        const task = tasks.find(t => t.id === taskId);
        
        if (task) {
            if (container.closest("#todo-column")) {
                task.updateStatus("To Do");
            } else if (container.closest("#inprogress-column")) {
                task.updateStatus("In Progress");
            } else if (container.closest("#done-column")) {
                task.updateStatus("Done");
            }
            renderTasks();
        }
    });
});

// Initial Render
renderTasks();