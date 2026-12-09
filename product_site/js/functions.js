/*
Name: D'Juan Lawton
Date: November 15, 2026
Project: StudySync
Description: Functions for creating, validating,
sorting, and completing tasks.
AI document link : https://docs.google.com/document/d/1bEoZcUYVip_X-prHXbmGytvvkclj_BZU_J14kICTBck/edit?usp=sharing
*/

// Get elements using their actual HTML IDs
const taskForm = document.getElementById("taskForm");
const taskNameInput = document.getElementById("Task");
const taskDueDateInput = document.getElementById("Date");


// Form submission event
taskForm.addEventListener("submit", function(event) {

    // Prevent the webpage from refreshing
    // AI helped me figure out this event. It stops the page from refreshing on the form submission.
    event.preventDefault();

    // User values
    const taskName = taskNameInput.value;
    const dueDate = taskDueDateInput.value;

    // Get the radio button value
    const selectedType = document.querySelector(
        'input[name="type"]:checked'
    );

    const taskType = selectedType ? selectedType.value : "";

    // Call the addTask function
    const newTask = addTask(taskName, dueDate, taskType);

    if (newTask !== null) {

        console.log("Task successfully added!", newTask);

        // Display updated tasks
        displayTasks(tasks);

        // Display success message
        document.getElementById("formFeedback").textContent =
            "Task added successfully!";

        // Clear previous input feedback
        document.getElementById("taskFeedback").textContent = "";

        // Clear the form
        taskForm.reset();

    } else {

        // Display error message
        document.getElementById("formFeedback").textContent =
            "Please complete all fields.";

    }
});

// Variables
// Load previously saved tasks from local storage
var tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Generate a unique ID for each new task
var next_TaskId = tasks.length > 0
    ? Math.max(...tasks.map(task => task.id)) + 1
    : 1;

// Function to save tasks to local storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// Display function.
// Purpose: Display a welcome message when the task system loads.
// This function has no parameters or return value.
function displayMessage() {

    // One Piece themed message (disabled until after presentation)
    /*
    alert("🏴‍☠️ Ahoy, future Pirate King! Welcome aboard StudySync! Your journey to conquer assignments, defeat deadlines, and discover academic success starts here. Set your course, organize your tasks, and sail toward your goals. The One Piece awaits!");
    */

    // Standard welcome message
    alert("Welcome to StudySync! Organize your assignments, track your progress, manage your deadlines, and stay on top of your academic goals.");
}

// Function Validate task
// This function checks that all required fields are completed with the 
// Parameters: taskName, dueDate, taskType and Return Value is true or false.
function validateTask(task_name, task_duedate,task_type){
    if(!task_name.trim() || !task_duedate || !task_type){
        return false;
    }

    return true;
}

// Function Add a new task
// This function creates a task and add it to the task list with the
// Parameters: taskName, dueDate, taskType and Return Value is a 
// New task or null.
function addTask(task_name, task_duedate,task_type){
    
    if(!validateTask(task_name, task_duedate,task_type)){
        console.log("Plesase complete all tasks.");
        return null;
    }

    var task = {
        id: next_TaskId++,
        name: task_name.trim(),
        date: task_duedate,
        type: task_type,
        complete: false
    };

    tasks.push(task);
    
    // Save the updated task list
    saveTasks();

    console.log("Added task:", task);

    return task;
}


// Function Sort tasks by due date
// This function should sort tasks by their due dates and Uses Parameter: taskList to
// Return a Sorted array.
function sortTasksByDueDate(tasks){
    return [...tasks].sort((a, b) => {
        return new Date(a.date) - new Date(b.date);
    });
}

// Function: Mark a task as complete or incomplete
// Parameter: taskId - ID of the selected task
function markTaskComplete(taskId) {
    const task = tasks.find(task => task.id === taskId);

    if (task) {
        task.complete = !task.complete;
        saveTasks();
        displayTasks(tasks);
    }
}

// Function: Delete a task from the task list
// Parameter: taskId - ID of the selected task
function deleteTask(taskId) {
    tasks = tasks.filter(task => task.id !== taskId);

    saveTasks();
    displayTasks(tasks);
}

// Function: Display tasks in the HTML table
// Parameter: taskList - array of tasks
function displayTasks(taskList) {

    const taskTable = document.getElementById("taskList");

    // Clear existing table rows
    taskTable.innerHTML = "";

    // Sort tasks by their due dates
    const sortedTasks = sortTasksByDueDate(taskList);

    // Loop through tasks and create table rows
    sortedTasks.forEach(function(task) {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = task.name;

        const dateCell = document.createElement("td");
        dateCell.textContent = task.date;

        const typeCell = document.createElement("td");
        typeCell.textContent = task.type;

        // Create a cell for the action buttons
        const actionCell = document.createElement("td");

        // Create Complete button
        const completeButton = document.createElement("button");

        completeButton.textContent = task.complete
            ? "Undo" : "Complete";

        completeButton.className = "completeButton";

        completeButton.addEventListener("click", function() {
            markTaskComplete(task.id);
        });

        // Create Delete button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "deleteButton";

        deleteButton.addEventListener("click", function() {
            deleteTask(task.id);
        });

        // Style completed tasks
        if (task.complete) {
            nameCell.style.textDecoration = "line-through";
            nameCell.style.color = "green";
        }

        // Add buttons to the action cell
        actionCell.appendChild(completeButton);
        actionCell.appendChild(deleteButton);

        // Add cells to the table row
        row.appendChild(nameCell);
        row.appendChild(dateCell);
        row.appendChild(typeCell);
        row.appendChild(actionCell);

        taskTable.appendChild(row);
    });
    // Automatically update assignment progress
    updateAssignmentProgress(taskList);
}
// Focus event that tells the user what they need to enter.
taskNameInput.addEventListener("focus", function() {
    document.getElementById("taskFeedback").textContent =
    "Enter a task name to add to your planner.";

});

// Blur event that tells the user they can't leave the text feild empty.
taskNameInput.addEventListener("blur", function() {
    if (taskNameInput.value.trim() === "") {
        document.getElementById("taskFeedback").textContent =
            "Task name cannot be blank.";
    } else {
        document.getElementById("taskFeedback").textContent = "";
    }
});

// Display saved tasks when the webpage loads
window.addEventListener("load", function() {
    displayMessage();
    displayTasks(tasks);
});