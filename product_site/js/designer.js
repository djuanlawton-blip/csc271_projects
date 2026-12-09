/*
Name: D'Juan Lawton
Date: November 1, 2026
Description: Assignment Progress Tracker for StudySync
*/

// Function: Automatically update assignment progress
// Parameter: taskList - array of student tasks
function updateAssignmentProgress(taskList) {

    // Select HTML elements
    const totalInput = document.getElementById("totalAssignments");
    const completedInput = document.getElementById("completedAssignments");
    const result = document.getElementById("progressResult");
    const message = document.getElementById("progressMessage");
    const progressBar = document.getElementById("progressBar");
    const encouragement = document.getElementById("thoughtFullMessage");

    // Calculate task totals
    var total = taskList.length;

    var completed = taskList.filter(task => task.complete).length;

    var remaining = total - completed;

    // Calculate completion percentage
    var percentage = total === 0
        ? 0
        : (completed / total) * 100;

    // Update the webpage
    totalInput.textContent = total;
    completedInput.textContent = completed;

    message.textContent = "Remaining Tasks: " + remaining;

    result.textContent = "Progress: " + percentage.toFixed(1) + "%";

    progressBar.style.width = percentage + "%";

    // Display encouragement based on progress
    if (total === 0) {
        encouragement.textContent = "Add a task to get started!";
    }
    else if (percentage === 100) {
        encouragement.textContent = "Great job! All tasks completed!";
    }
    else if (percentage >= 75) {
        encouragement.textContent = "Almost there! Keep going!";
    }
    else if (percentage >= 50) {
        encouragement.textContent = "You're halfway there!";
    }
    else {
        encouragement.textContent = "Keep working toward your goals!";
    }
}