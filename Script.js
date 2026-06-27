// ===========================
// Select Elements
// ===========================

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const clearBtn = document.getElementById("clearBtn");

// ===========================
// Load Tasks from Local Storage
// ===========================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

// ===========================
// Add Task
// ===========================

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();

    displayTasks();

    taskInput.value = "";
}

// ===========================
// Display Tasks
// ===========================

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `

            <span>${task.text}</span>

            <div class="actions">

                <button class="complete" onclick="toggleTask(${index})">

                    <i class="fas fa-check"></i>

                </button>

                <button class="edit" onclick="editTask(${index})">

                    <i class="fas fa-edit"></i>

                </button>

                <button class="delete" onclick="deleteTask(${index})">

                    <i class="fas fa-trash"></i>

                </button>

            </div>

        `;

        taskList.appendChild(li);

    });

    taskCount.textContent = tasks.length;

}

// ===========================
// Complete Task
// ===========================

function toggleTask(index){

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

    displayTasks();

}

// ===========================
// Delete Task
// ===========================

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    displayTasks();

}

// ===========================
// Edit Task
// ===========================

function editTask(index){

    const newTask = prompt("Edit your task:", tasks[index].text);

    if(newTask !== null && newTask.trim() !== ""){

        tasks[index].text = newTask.trim();

        saveTasks();

        displayTasks();

    }

}

// ===========================
// Clear All Tasks
// ===========================

clearBtn.addEventListener("click", function(){

    if(confirm("Delete all tasks?")){

        tasks = [];

        saveTasks();

        displayTasks();

    }

});

// ===========================
// Save Local Storage
// ===========================

function saveTasks(){

    localStorage.setItem("tasks", JSON.stringify(tasks));

}