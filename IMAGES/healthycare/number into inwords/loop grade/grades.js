
$(document).ready(function() {

    // Array of student objects
    var students = [
        { name: "Ali", grade: "A" },
        { name: "Ahmed", grade: "B" },
        { name: "Sara", grade: "A+" },
        { name: "Ayesha", grade: "B+" },
        { name: "Usman", grade: "A" }
    ];

    // Loop through the array
    $.each(students, function(index, student) {

        // Create HTML list items
        $("#studentList").append(
            "<li class='student' data-grade='" +
            student.grade + "'>" +
            student.name + "</li>"
        );

    });

    // Click event on student names
    $("#studentList").on("click", ".student", function() {

        // Get student's name and grade
        var name = $(this).text();
        var grade = $(this).data("grade");

        // Display student's grade
        $("#result").text(
            name + "'s Grade is: " + grade
        );

    });

});
