document.addEventListener("DOMContentLoaded", function () {

    const roleSelect = document.getElementById("role");
    const studentFields = document.getElementById("studentFields");
    const wardenField = document.getElementById("wardenField");
    const form = document.getElementById("loginForm");

    roleSelect.addEventListener("change", function () {

        if (this.value === "Warden") {
            studentFields.style.display = "none";
            wardenField.style.display = "block";

            document.querySelectorAll("#studentFields input")
                .forEach(input => input.required = false);

            document.getElementById("wardenPassword").required = true;

        } else {
            studentFields.style.display = "block";
            wardenField.style.display = "none";

            document.querySelectorAll("#studentFields input")
                .forEach(input => input.required = true);

            document.getElementById("wardenPassword").required = false;
        }
    });

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const role = roleSelect.value;

        if (role === "Student") {

            const id = document.getElementById("studentId").value.trim();
            const name = document.getElementById("name").value.trim();
            const dept = document.getElementById("department").value.trim();
            const year = document.getElementById("year").value.trim();
            const phone = document.getElementById("phone").value.trim();

            let students = JSON.parse(localStorage.getItem("students")) || [];

            if (!students.some(s => s.id === id)) {
                students.push({ id, name, department: dept, year, phone });
                localStorage.setItem("students", JSON.stringify(students));
            }

            localStorage.setItem("currentStudent",
                JSON.stringify({ id, name, department: dept, year, phone })
            );

            localStorage.setItem("studentId", id);

            window.location.href = "student.html";
        }

        else if (role === "Warden") {

            const password = document.getElementById("wardenPassword").value;

            if (password === "warden123") {
                window.location.href = "warden.html";
            } else {
                alert("Incorrect Warden Password");
            }
        }
    });
});