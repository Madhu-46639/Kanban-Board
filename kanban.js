document.addEventListener("DOMContentLoaded", loadTasks);

function addTask(status) {
    const input = document.getElementById(status + "-input");
    const text = input.value.trim();

    if (text === "") return;

    const task = {
        id: Date.now(),
        text: text,
        status: status
    };

    saveTask(task);
    createTaskElement(task);

    input.value = "";
}

function createTaskElement(task) {
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");
    taskDiv.setAttribute("draggable", true);
    taskDiv.setAttribute("data-id", task.id);

    taskDiv.innerHTML = `
        ${task.text}
        <button onclick="deleteTask(${task.id})">X</button>
    `;

    taskDiv.addEventListener("dragstart", dragStart);

    document.getElementById(task.status).appendChild(taskDiv);
}

function dragStart(e) {
    e.dataTransfer.setData("text/plain", e.target.dataset.id);
}

document.querySelectorAll(".task-list").forEach(list => {
    list.addEventListener("dragover", e => e.preventDefault());
    list.addEventListener("drop", dropTask);
});

function dropTask(e) {
    const id = e.dataTransfer.getData("text");
    const taskDiv = document.querySelector(`[data-id='${id}']`);
    e.target.closest(".task-list").appendChild(taskDiv);
    updateTaskStatus(id, e.target.closest(".task-list").id);
}

function deleteTask(id) {
    let tasks = getTasks().filter(task => task.id !== id);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    init();
}

function saveTask(task) {
    const tasks = getTasks();
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function updateTaskStatus(id, newStatus) {
    let tasks = getTasks();
    tasks = tasks.map(task => {
        if (task.id == id) {
            task.status = newStatus;
        }
        return task;
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    init();
}

function init() {
    document.querySelectorAll(".task-list").forEach(list => list.innerHTML = "");
    getTasks().forEach(createTaskElement);
}
