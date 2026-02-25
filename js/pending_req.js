document.addEventListener("DOMContentLoaded", function () {

    let leaves = JSON.parse(localStorage.getItem("leaves")) || [];
    let table = document.getElementById("pendingTable");

    function updateStatus(index, status) {
        leaves[index].status = status;
        localStorage.setItem("leaves", JSON.stringify(leaves));
        location.reload();
    }

    leaves.forEach((l, index) => {

        if (l.status === "Pending") {

            let row = table.insertRow();

            row.insertCell(0).innerText = l.studentId;
            row.insertCell(1).innerText = l.type;
            row.insertCell(2).innerText = l.from;
            row.insertCell(3).innerText = l.to;
            row.insertCell(4).innerText = l.reason;

            let actionCell = row.insertCell(5);

            actionCell.innerHTML =
                `<button onclick="updateStatus(${index}, 'Approved')">Approve</button>
                 <button onclick="updateStatus(${index}, 'Rejected')">Reject</button>`;
        }
    });

});