const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const allBtn = document.getElementById("allBtn");
const activeBtn = document.getElementById("activeBtn");
const completedBtn = document.getElementById("completedBtn");
const totalTasksSpan = document.getElementById("totalTasks");
const completedTasksSpan = document.getElementById("completedTasks");
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    totalTasksSpan.textContent = `Total: ${total}`;
    completedTasksSpan.textContent = `Completed: ${completed}`;
}
function setActiveFilter(button) {
    document.querySelectorAll(".filters button").forEach(btn => {
        btn.classList.remove("active");
    });
    button.classList.add("active");
}

function renderTasks() {
    taskList.innerHTML = "";
    let filteredTasks = tasks;
    if (currentFilter === "active") {
        filteredTasks = tasks.filter(t => !t.completed);
    }
    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(t => t.completed);
    }
    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        if (task.completed)
            li.classList.add("completed");
        const span = document.createElement("span");
        span.textContent = task.text;
        span.onclick = () => toggleComplete(task.id);
        const completeBtn = document.createElement("button");
        completeBtn.textContent = "✔";
        completeBtn.onclick = () => toggleComplete(task.id);
        const editBtn = document.createElement("button");
        editBtn.textContent = "✏";
        editBtn.onclick = () => editTask(task.id, li);
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑";
        deleteBtn.onclick = () => deleteTask(task.id);
        const btnContainer = document.createElement("div");
        btnContainer.className = "task-buttons";
        btnContainer.appendChild(completeBtn);
        btnContainer.appendChild(editBtn);
        btnContainer.appendChild(deleteBtn);
        li.appendChild(span);
        li.appendChild(btnContainer);
        taskList.appendChild(li);
    });
    updateCounter();
}

function addTask() {
    const text = taskInput.value.trim();
    if (!text)
        return;
    tasks.push({
        id: Date.now(),
        text,
        completed: false
    });
    taskInput.value = "";
    saveTasks();
    renderTasks();
}

function toggleComplete(id) {
    tasks = tasks.map(t => t.id === id ? Object.assign(Object.assign({}, t), { completed: !t.completed }) : t);
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

function editTask(id, li) {
    const task = tasks.filter(t => t.id === id)[0];
    if (!task)
        return;
    li.innerHTML = "";
    const input = document.createElement("input");
    input.value = task.text;
    input.className = "edit-input";
    const saveBtn = document.createElement("button");
    saveBtn.textContent = "💾";
    saveBtn.onclick = () => {
        const newText = input.value.trim();
        if (!newText)
            return;
        task.text = newText;
        saveTasks();
        renderTasks();
    };
    li.appendChild(input);
    li.appendChild(saveBtn);
}

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter")
        addTask();
});

allBtn.onclick = () => {
    currentFilter = "all";
    setActiveFilter(allBtn);
    renderTasks();
};
activeBtn.onclick = () => {
    currentFilter = "active";
    setActiveFilter(activeBtn);
    renderTasks();
};
completedBtn.onclick = () => {
    currentFilter = "completed";
    setActiveFilter(completedBtn);
    renderTasks();
};
setActiveFilter(allBtn);
renderTasks();