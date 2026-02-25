document.addEventListener("DOMContentLoaded", function () {

    let form = document.getElementById("reportForm");
    let table = document.getElementById("feeReportTable");
    let rate = 150;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        table.innerHTML = "";

        let selectedMonth = document.getElementById("reportMonth").value;
        let leaves = JSON.parse(localStorage.getItem("leaves")) || [];

        let students = {};

        leaves.forEach(l => {

            if (l.status === "Approved" && l.from.startsWith(selectedMonth)) {

                if (!students[l.studentId]) {
                    students[l.studentId] = {
                        fullDays: 0,
                        halfDays: 0
                    };
                }

                if (l.type === "Full Day") {
                    let d1 = new Date(l.from);
                    let d2 = new Date(l.to);
                    students[l.studentId].fullDays +=
                        (d2 - d1) / (1000 * 60 * 60 * 24) + 1;
                }

                if (l.type === "Half Day") {
                    students[l.studentId].halfDays += 1;
                }
            }
        });

        Object.keys(students).forEach(id => {

            let s = students[id];
            let totalDays = s.fullDays + (s.halfDays * 0.5);
            let fee = totalDays * rate;

            let row = table.insertRow();
            row.insertCell(0).innerText = id;
            row.insertCell(1).innerText = totalDays;
            row.insertCell(2).innerText = "₹" + fee;
        });

        if (Object.keys(students).length === 0) {
            table.innerHTML =
                "<tr><td colspan='3'>No records found for selected month</td></tr>";
        }

    });

});