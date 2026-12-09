
/*
Name: D'Juan Lawton
Date: December 9, 2026
Description: Displays saved tasks, courses,
upcoming deadlines, and academic progress
on the StudySync homepage.

*/

// Function: Update the student dashboard
function updateDashboard() {

    // Retrieve saved tasks and courses
    const tasks = JSON.parse(
        localStorage.getItem("tasks")
    ) || [];

    const courses = JSON.parse(
        localStorage.getItem("courses")
    );

    // Calculate task statistics
    const total = tasks.length;

    const completed = tasks.filter(
        task => task.complete
    ).length;

    const remaining = total - completed;

    // Count courses, including initial example courses
    const courseCount = courses === null
        ? 2 : courses.length;

    // Calculate completion percentage
    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    // Update dashboard statistics
    document.getElementById("dashboardTotal")
        .textContent = total;

    document.getElementById("dashboardCompleted")
        .textContent = completed;

    document.getElementById("dashboardRemaining")
        .textContent = remaining;

    document.getElementById("dashboardCourses")
        .textContent = courseCount;

    // Update progress bar
    document.getElementById("dashboardProgressBar")
        .style.width = percentage + "%";

    document.getElementById("dashboardPercentage")
        .textContent = percentage + "%";

    // Display upcoming tasks
    const upcomingList = document.getElementById(
        "upcomingTasks"
    );

    upcomingList.innerHTML = "";

    // Get today's date without the time
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Find incomplete tasks and sort by due date
    const upcoming = tasks.filter(
        task => !task.complete
    ).sort(
        (a, b) => a.date.localeCompare(b.date)
    );

    // Display a message if no tasks remain
    if (upcoming.length === 0) {

        const item = document.createElement("li");

        item.textContent = total === 0
            ? "No tasks added yet!"
            : "All tasks completed! Great job!";

        upcomingList.appendChild(item);
    }

    // Display the next five incomplete tasks
    upcoming.slice(0, 5).forEach(function(task) {

        const item = document.createElement("li");

        const dueDate = new Date(
            task.date + "T00:00:00"
        );

        item.textContent = task.name +
            " | " + task.type +
            " | Due: " + dueDate.toLocaleDateString();

        // Highlight overdue tasks
        if (dueDate < today) {

            item.textContent += " - Overdue!";
            item.classList.add("overdueTask");
        }

        upcomingList.appendChild(item);
    });
}

// Update dashboard when the page is displayed
window.addEventListener("pageshow", updateDashboard);

// Update if saved data changes in another tab
window.addEventListener("storage", updateDashboard);