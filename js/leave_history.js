document.addEventListener("DOMContentLoaded", function() {

    let leaves = JSON.parse(localStorage.getItem("leaves")) || [];
    let studentId = localStorage.getItem("studentId");

    if (!studentId) {
        window.location.href = "hostel.html";
        return;
    }

    let table = document.getElementById("leaveTable");

    leaves.forEach((l) => {
        if (l.studentId === studentId) {

            let row = table.insertRow();

            row.insertCell(0).innerText = l.from;
            row.insertCell(1).innerText = l.to;
            row.insertCell(2).innerText = l.type;
            row.insertCell(3).innerText = l.reason;
            row.insertCell(4).innerText = l.status;
        }
    });

});