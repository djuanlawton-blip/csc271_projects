/*
Name: D'juan Lawton
Date: December 6, 2026
Description: This script creates Course objects for the
StudySync Course Grade Tracker. It allows students to
view course information, update grades, and calculate
letter grades.

*/

// Constructor for Course objects
function Course(courseName, courseCode, professor, currentGrade) {

    this.courseName = courseName;
    this.courseCode = courseCode;
    this.professor = professor;
    this.currentGrade = currentGrade;

    // Updates the student's grade
    this.updateGrade = function(newGrade) {
        this.currentGrade = newGrade;
    };

    // Converts the numerical grade into a letter grade
this.getLetterGrade = function() {

    if (this.currentGrade >= 90) {
        return "A";
    } else if (this.currentGrade >= 80) {
        return "B";
    } else if (this.currentGrade >= 70) {
        return "C";
    } else if (this.currentGrade >= 60) {
        return "D";
    } else {
        return "F";
    }

};

// Returns course information
this.getCourseInfo = function() {

    return this.courseCode + " - " + this.courseName +
        " | Professor: " + this.professor +
        " | Grade: " + this.currentGrade + "%" +
        " (" + this.getLetterGrade() + ")";

};

}

// Creates two Course objects
const course1 = new Course(
    "Database Systems",
    "CSC 436",
    "Professor Smith",
    87
);

const course2 = new Course(
    "Programming Languages",
    "CSC 301",
    "Professor Johnson",
    94
);

// Load saved courses from local storage
const savedCourses = JSON.parse(localStorage.getItem("courses"));

// Array to store all Course objects
const courses = savedCourses !== null
    ? savedCourses.map(course => new Course(
        course.courseName,
        course.courseCode,
        course.professor,
        course.currentGrade
    ))
    : [course1, course2];

// Function: Save courses to local storage
function saveCourses() {
    localStorage.setItem("courses", JSON.stringify(courses));
}

// Test the Course objects and their methods
console.log(course1.getCourseInfo());
console.log(course2.getCourseInfo());

// Select the course list container
const courseList = document.getElementById("courseList");

// Function to display all Course objects
function displayCourses() {

    // Clear the existing course cards
    courseList.innerHTML = "";

    // Loop through courses in the array
    courses.forEach(function(course, index) {

        // Create a course card
        const card = document.createElement("div");
        card.className = "course-card";

        card.innerHTML = `
            <h3></h3>
            <p class="course-code"></p>
            <p class="professor"></p>
            <p>Current Grade: ${course.currentGrade}%</p>
            <p>Letter Grade: ${course.getLetterGrade()}</p>

            <label for="grade${index}">New Grade:</label>
            <input type="number" id="grade${index}"
                   min="0" max="100" step="any">

            <button id="updateGrade${index}">
                Update Grade
            </button>

            <button id="removeCourse${index}" class="remove-course">
            Remove Course
            </button>
        `;

        // Display course information
        card.querySelector("h3").textContent = course.courseName;

        card.querySelector(".course-code").textContent =
            "Course Code: " + course.courseCode;

        card.querySelector(".professor").textContent =
            "Professor: " + course.professor;

        // Add the card to the webpage
        courseList.appendChild(card);

        // Event for updating the course grade
        document.getElementById("updateGrade" + index)
            .addEventListener("click", function() {

                const gradeInput =
                    document.getElementById("grade" + index);

                const newGrade = Number(gradeInput.value);

                if (gradeInput.value === "" ||
                    !Number.isFinite(newGrade) ||
                    newGrade < 0 || newGrade > 100) {

                    alert("Please enter a valid grade between 0 and 100.");
                    return;
                }

                course.updateGrade(newGrade);

                    // Save the updated grade
                    saveCourses();

                    displayCourses();

            });

            // Event for removing a course
        document.getElementById("removeCourse" + index)
            .addEventListener("click", function() {

                // Confirm message before removing the course
                if (confirm("Are you sure you want to remove this course?")) {

                    courses.splice(index, 1);
                    // Save the remaining courses
                    saveCourses();
                    
                    displayCourses();

                }

            });

    });

}

// Display the courses when the webpage loads
displayCourses();

// Select the Add Course form
const courseForm = document.getElementById("courseForm");

// Event for adding a new course
courseForm.addEventListener("submit", function(event) {

    // Prevent the webpage from refreshing
    event.preventDefault();

    // Get the information from user
    const courseName = document.getElementById("courseName").value.trim();
    const courseCode = document.getElementById("courseCode").value.trim();
    const professor = document.getElementById("professor").value.trim();
    const gradeInput = document.getElementById("currentGrade").value;
    const currentGrade = Number(gradeInput);

    // Validate the course information
    if (courseName === "" || courseCode === "" ||
        professor === "" || gradeInput === "" ||
        !Number.isFinite(currentGrade) ||
        currentGrade < 0 || currentGrade > 100) {

        alert("Please enter valid course information.");
        return;
    }

    // Create a new Course object
    const newCourse = new Course(
        courseName,
        courseCode,
        professor,
        currentGrade
    );

    // Add the new object to the array
    courses.push(newCourse);

    // Save the updated course list
    saveCourses();

    // Display the updated course list
    displayCourses();

    // Clear the form
    courseForm.reset();

});