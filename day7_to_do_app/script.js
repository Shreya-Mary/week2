let tasks = [];
let filter = "all";

let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");
let errorMsg = document.getElementById("errorMsg");

/* Add Task */
function addTask() {
    let text = taskInput.value.trim();

    if (text === "") {
        errorMsg.innerText = "Task cannot be empty";
        return;
    }

    errorMsg.innerText = "";

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    taskInput.value = "";
    renderTasks();
}

/* Render Tasks */
function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (filter === "completed") return task.completed;
        if (filter === "pending") return !task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        let li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";

        /* Left side: checkbox + text */
        let leftDiv = document.createElement("div");
        leftDiv.className = "d-flex align-items-center";

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "form-check-input me-2";
        checkbox.checked = task.completed;

        checkbox.onchange = () => toggleTask(task.id);

        let span = document.createElement("span");
        span.innerText = task.text;
        if (task.completed) span.classList.add("completed");

        leftDiv.append(checkbox, span);

        /* Right side: buttons */
        let btnDiv = document.createElement("div");

        let editBtn = document.createElement("button");
        editBtn.className = "btn btn-sm btn-warning me-1";
        editBtn.innerText = "Edit";
        editBtn.onclick = () => editTask(task.id);

        let delBtn = document.createElement("button");
        delBtn.className = "btn btn-sm btn-danger";
        delBtn.innerText = "Delete";
        delBtn.onclick = () => deleteTask(task.id);

        btnDiv.append(editBtn, delBtn);

        li.append(leftDiv, btnDiv);
        taskList.appendChild(li);
    });

    updateCounter();
}

/* Toggle Completed */
function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    renderTasks();
}

/* Delete Task */
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

/* Edit Task */
function editTask(id) {
    let newText = prompt("Edit task");

    if (newText !== null && newText.trim() !== "") {
        tasks = tasks.map(task =>
            task.id === id ? { ...task, text: newText } : task
        );
        renderTasks();
    }
}

/* Update Counter */
function updateCounter() {
    document.getElementById("totalCount").innerText = tasks.length;
    document.getElementById("completedCount").innerText =
        tasks.filter(task => task.completed).length;
}

/* Filter Tasks */
function filterTasks(type) {
    filter = type;
    renderTasks();
}

/* Theme Toggle */
document.getElementById("themeBtn").onclick = function () {
    document.body.classList.toggle("dark");
};
