
/*
Name: D'Juan Lawton
Date: December 9, 2026
Description: Generates an interactive academic calendar
that allows students to navigate between months.

*/

// Get the current date
const today = new Date();

// Store the displayed month and year
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();

// Select calendar elements
const calendarMonth = document.getElementById("calendarMonth");
const calendarBody = document.getElementById("calendarBody");

const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");
const todayButton = document.getElementById("todayButton");

// Array containing the names of each month
const monthNames = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

// Function: Generate the calendar for a month and year
function displayCalendar(month, year) {
    // Load saved tasks from the Assignment Board
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    // Display the month and year
    calendarMonth.textContent = monthNames[month] + " " + year;

    // Clear the previous calendar
    calendarBody.innerHTML = "";

    // Find the first weekday of the month
    const firstDay = new Date(year, month, 1).getDay();

    // Find the total number of days in the month
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let date = 1;

    // Generate calendar rows
    for (let i = 0; i < 6; i++) {

        const row = document.createElement("tr");

        // Generate seven days for each week
        for (let j = 0; j < 7; j++) {

            const cell = document.createElement("td");

            // Leave empty cells before and after the month
            if ((i === 0 && j < firstDay) || date > daysInMonth) {

                cell.textContent = "";

            } else {
                
                // Display the calendar date
                const dateLabel = document.createElement("div");
                dateLabel.textContent = date;
                dateLabel.className = "calendarDate";

                cell.appendChild(dateLabel);

                // Format the date to match saved task dates
                const formattedDate = year + "-" +
                    String(month + 1).padStart(2, "0") + "-" +
                    String(date).padStart(2, "0");

                // Find tasks due on this date
                const dailyTasks = savedTasks.filter(task =>
                    task.date === formattedDate
                );

                // Display each task inside the calendar cell
                dailyTasks.forEach(function(task) {

                    const taskItem = document.createElement("div");

                    taskItem.textContent = task.name;
                    taskItem.className = "calendarTask";

                    // Apply category styling
                    taskItem.classList.add(task.type.toLowerCase());

                    // Display completed tasks differently
                    if (task.complete) {
                        taskItem.classList.add("completedTask");
                    }

                    cell.appendChild(taskItem);
                });

                // Highlight today's date
                if (
                    date === today.getDate() &&
                    month === today.getMonth() &&
                    year === today.getFullYear()
                ) {
                    cell.classList.add("today");
                }

                date++;
            }

            row.appendChild(cell);
        }

        calendarBody.appendChild(row);

        // Stop generating rows when the month ends
        if (date > daysInMonth) {
            break;
        }
    }
}

// Event: Navigate to the previous month
prevMonth.addEventListener("click", function() {

    currentMonth--;

    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }

    displayCalendar(currentMonth, currentYear);
});

// Event: Navigate to the next month
nextMonth.addEventListener("click", function() {

    currentMonth++;

    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }

    displayCalendar(currentMonth, currentYear);
});

// Event: Return to the current month
todayButton.addEventListener("click", function() {

    currentMonth = today.getMonth();
    currentYear = today.getFullYear();

    displayCalendar(currentMonth, currentYear);
});

// Display the calendar when the webpage loads
displayCalendar(currentMonth, currentYear);