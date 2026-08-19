// ========================================
// SELECT HTML ELEMENTS
// ========================================

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const clearBtn = document.getElementById("clearBtn");
const emptyMessage = document.getElementById("emptyMessage");


// ========================================
// LOAD TASKS FROM LOCAL STORAGE
// ========================================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// ========================================
// DISPLAY TASKS
// ========================================

function displayTasks() {

    // Clear existing tasks
    taskList.innerHTML = "";

    // Show or hide empty message
    if (tasks.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }


    // Create each task
    tasks.forEach(function(task) {

        const li = document.createElement("li");

        li.className = "task-item";


        // Add completed class
        if (task.completed) {
            li.classList.add("completed");
        }


        // Create task HTML
        li.innerHTML = `
            <input
                type="checkbox"
                class="task-checkbox"
                ${task.completed ? "checked" : ""}
                aria-label="Mark task as completed"
            >

            <span class="task-text">
                ${escapeHTML(task.text)}
            </span>

            <div class="task-actions">

                <button
                    type="button"
                    class="edit-btn">
                    Edit
                </button>

                <button
                    type="button"
                    class="delete-btn">
                    Delete
                </button>

            </div>
        `;


        // ========================================
        // COMPLETE TASK
        // ========================================

        const checkbox = li.querySelector(".task-checkbox");

        checkbox.addEventListener("change", function() {

            task.completed = checkbox.checked;

            saveTasks();

            displayTasks();
        });


        // ========================================
        // EDIT TASK
        // ========================================

        const editButton = li.querySelector(".edit-btn");

        editButton.addEventListener("click", function() {

            const newTask = prompt(
                "Edit your task:",
                task.text
            );


            // User clicked Cancel
            if (newTask === null) {
                return;
            }


            const updatedTask = newTask.trim();


            // Prevent empty task
            if (updatedTask === "") {

                alert("Task cannot be empty.");

                return;
            }


            // Update task
            task.text = updatedTask;

            saveTasks();

            displayTasks();
        });


        // ========================================
        // DELETE TASK
        // ========================================

        const deleteButton = li.querySelector(".delete-btn");

        deleteButton.addEventListener("click", function() {

            const confirmDelete = confirm(
                "Are you sure you want to delete this task?"
            );


            if (!confirmDelete) {
                return;
            }


            // Remove selected task
            tasks = tasks.filter(function(item) {

                return item.id !== task.id;

            });


            saveTasks();

            displayTasks();
        });


        // Add task to the list
        taskList.appendChild(li);
    });


    // Update task counter
    updateTaskCount();
}


// ========================================
// ADD TASK
// ========================================

function addTask() {

    const taskText = taskInput.value.trim();


    // Prevent empty task
    if (taskText === "") {

        alert("Please enter a task.");

        taskInput.focus();

        return;
    }


    // Create new task
    const newTask = {

        id: Date.now(),

        text: taskText,

        completed: false

    };


    // Add task to array
    tasks.push(newTask);


    // Save task
    saveTasks();


    // Clear input
    taskInput.value = "";

    taskInput.focus();


    // Refresh task list
    displayTasks();
}


// ========================================
// SAVE TASKS TO LOCAL STORAGE
// ========================================

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}


// ========================================
// UPDATE TASK COUNT
// ========================================

function updateTaskCount() {

    const totalTasks = tasks.length;


    if (totalTasks === 1) {

        taskCount.textContent = "1 task";

    } else {

        taskCount.textContent = `${totalTasks} tasks`;

    }
}


// ========================================
// CLEAR ALL TASKS
// ========================================

clearBtn.addEventListener("click", function() {

    // Nothing to clear
    if (tasks.length === 0) {
        return;
    }


    const confirmClear = confirm(
        "Are you sure you want to clear all tasks?"
    );


    if (!confirmClear) {
        return;
    }


    // Remove all tasks
    tasks = [];


    // Update localStorage
    saveTasks();


    // Refresh display
    displayTasks();
});


// ========================================
// FORM SUBMIT EVENT
// ========================================

taskForm.addEventListener("submit", function(event) {

    // Prevent page reload
    event.preventDefault();

    addTask();
});


// ========================================
// PREVENT HTML INJECTION
// ========================================

function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


// ========================================
// INITIAL DISPLAY
// ========================================

displayTasks();