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

    message.textContent = "Remaining Missions: " + remaining;

    result.textContent = "Voyage Progress: " + percentage.toFixed(1) + "%";

    progressBar.style.width = percentage + "%";

    // Display encouragement based on progress
    if (total === 0) {
        encouragement.textContent = "Add a mission to begin your voyage!";
    }
    else if (percentage === 100) {
        encouragement.textContent = "Congratulations, Captain! All missions completed!";
    }
    else if (percentage >= 75) {
        encouragement.textContent = "Land is in sight! Keep sailing!";
    }
    else if (percentage >= 50) {
        encouragement.textContent = "You're halfway through your voyage!";
    }
    else {
        encouragement.textContent = "Stay the course, Captain!";
    }
}