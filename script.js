// This array stores all task objects.
// Each task has text and completed status.
let tasks = [];

const taskInput = document.getElementById("taskInput");
const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const messageBox = document.getElementById("messageBox");
const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const pendingCount = document.getElementById("pendingCount");

const storageKey = "roseGoldTodoTasks";
const noteClasses = ["note-blush", "note-cream", "note-mauve", "note-peach"];
const tilts = ["-1.5deg", "1deg", "-0.8deg", "1.4deg"];

// Load tasks from localStorage when the page starts.
function loadTasks() {
    const savedTasks = localStorage.getItem(storageKey);

    if (savedTasks !== null) {
        tasks = JSON.parse(savedTasks);
    }
}

// Save the current task array to localStorage.
function saveTasks() {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
}

// Show a small message to the user.
function showMessage(message) {
    messageBox.textContent = message;

    setTimeout(function () {
        messageBox.textContent = "";
    }, 1800);
}

// Add a new task from the input box.
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        showMessage("Please enter a task.");
        return;
    }

    const newTask = {
        text: taskText,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
    taskInput.value = "";
}

// Delete one task using its position in the array.
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

// Change completed status true/false.
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// Update the task summary cards.
function updateStats() {
    const completedTasks = tasks.filter(function (task) {
        return task.completed;
    }).length;

    totalCount.textContent = tasks.length;
    completedCount.textContent = completedTasks;
    pendingCount.textContent = tasks.length - completedTasks;
}

// Display all tasks on the page.
function renderTasks() {
    taskList.innerHTML = "";
    updateStats();

    if (tasks.length === 0) {
        const emptyText = document.createElement("li");
        emptyText.className = "empty-text";
        emptyText.textContent = "No tasks yet. Write your first task above.";
        taskList.appendChild(emptyText);
        return;
    }

    tasks.forEach(function (task, index) {
        const taskCard = document.createElement("li");
        const colorClass = noteClasses[index % noteClasses.length];
        taskCard.className = "task-card " + colorClass;
        taskCard.style.setProperty("--tilt", tilts[index % tilts.length]);

        if (task.completed) {
            taskCard.classList.add("completed");
        }

        const noteInner = document.createElement("div");
        noteInner.className = "note-inner";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-check";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", function () {
            toggleTask(index);
        });

        const taskText = document.createElement("p");
        taskText.className = "task-text";
        taskText.textContent = task.text;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.innerHTML = "&#128465;";
        deleteButton.title = "Delete task";
        deleteButton.addEventListener("click", function () {
            deleteTask(index);
        });

        noteInner.appendChild(checkbox);
        noteInner.appendChild(taskText);
        noteInner.appendChild(deleteButton);
        taskCard.appendChild(noteInner);
        taskList.appendChild(taskCard);
    });
}

// Submit form by clicking Add Task or pressing Enter.
taskForm.addEventListener("submit", function (event) {
    event.preventDefault();
    addTask();
});

loadTasks();
renderTasks();
