document.addEventListener("DOMContentLoaded", function () {

    // Get current logged-in student
    let student = JSON.parse(localStorage.getItem("currentStudent"));

    // If no login, redirect to login page
    if (!student) {
        window.location.href = "hostel.html";
        return;
    }

    // Fill profile details dynamically
    document.getElementById("p_id").innerText = student.id;
    document.getElementById("p_name").innerText = student.name;
    document.getElementById("p_dept").innerText = student.department;
    document.getElementById("p_year").innerText = student.year;
    document.getElementById("p_phone").innerText = student.phone;

});