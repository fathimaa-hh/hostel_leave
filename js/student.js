document.addEventListener("DOMContentLoaded", function () {

    let leaves = JSON.parse(localStorage.getItem("leaves")) || [];
    let studentId = localStorage.getItem("studentId");

    if (!studentId) {
        window.location.href = "hostel.html";
        return;
    }

    let total = 0;
    let pending = 0;
    let approvedDays = 0;
    let rate = 150;

    let table = document.getElementById("recentTable");

    leaves.forEach(l => {

        if (l.studentId === studentId) {

            total++;

            if (l.status === "Pending") pending++;

            if (l.status === "Approved") {

                if (l.type === "Full Day") {
                    let d1 = new Date(l.from);
                    let d2 = new Date(l.to);
                    approvedDays += (d2 - d1) / (1000*60*60*24) + 1;
                }

                if (l.type === "Half Day") {
                    approvedDays += 0.5;
                }
            }

            // Add to recent table
            let row = table.insertRow();
            row.insertCell(0).innerText = l.from;
            row.insertCell(1).innerText = l.to;
            row.insertCell(2).innerText = l.type;
            row.insertCell(3).innerText = l.status;
        }
    });

    document.getElementById("totalLeaves").innerText = total;
    document.getElementById("pendingLeaves").innerText = pending;
    document.getElementById("totalDays").innerText = approvedDays;
    document.getElementById("totalFee").innerText = "₹" + (approvedDays * rate);

});