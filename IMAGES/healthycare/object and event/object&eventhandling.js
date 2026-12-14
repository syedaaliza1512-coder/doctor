
// Array of student objects
var students = [
    { name: "Ali", grade: "A" },
    { name: "Ahmed", grade: "B" },
    { name: "Sara", grade: "A+" },
    { name: "Ayesha", grade: "B+" },
    { name: "Usman", grade: "A" }
];

// Get the HTML list //
var studentList = document.getElementById("studentList");

// Loop through the students array//
students.forEach(function(student) {

    // Create a list item
    var li = document.createElement("li");

    // Add student name //
    li.textContent = student.name;

    // Click event //
    li.addEventListener("click", function() {

        // Display student's grade //
        document.getElementById("result").textContent =
            student.name + "'s Grade is: " + student.grade;

    });

    // Add list item to HTML //
    studentList.appendChild(li);

});
