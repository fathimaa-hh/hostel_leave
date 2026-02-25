// Make updateStatus GLOBAL
function updateStatus(index, status) {

    let leaves = JSON.parse(localStorage.getItem("leaves")) || [];
    leaves[index].status = status;
    localStorage.setItem("leaves", JSON.stringify(leaves));
    location.reload();
}

document.addEventListener("DOMContentLoaded", function () {

    let leaves = JSON.parse(localStorage.getItem("leaves")) || [];
    let table = document.getElementById("wardenTable");

    let students = new Set();
    let pending = 0;
    let approved = 0;

    leaves.forEach((l, index) => {

        students.add(l.studentId);

        if (l.status === "Pending") pending++;
        if (l.status === "Approved") approved++;

        let row = table.insertRow();

        row.insertCell(0).innerText = l.studentId;
        row.insertCell(1).innerText = l.type;
        row.insertCell(2).innerText = l.from;
        row.insertCell(3).innerText = l.to;
        row.insertCell(4).innerText = l.reason;
        row.insertCell(5).innerText = l.status;

        let actionCell = row.insertCell(6);

        if (l.status === "Pending") {
            actionCell.innerHTML =
                `<button onclick="updateStatus(${index}, 'Approved')">Approve</button>
                 <button onclick="updateStatus(${index}, 'Rejected')">Reject</button>`;
        } else {
            actionCell.innerHTML = "-";
        }
    });

    document.getElementById("totalStudents").innerText = students.size;
    document.getElementById("pendingCount").innerText = pending;
    document.getElementById("approvedCount").innerText = approved;

});