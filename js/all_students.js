document.addEventListener("DOMContentLoaded", function () {

    let leaves = JSON.parse(localStorage.getItem("leaves")) || [];
    let rate = 150;
    let studentsMap = {};

    // Group leaves by student
    leaves.forEach(l => {

        if (!studentsMap[l.studentId]) {
            studentsMap[l.studentId] = {
                totalLeaves: 0,
                approvedLeaves: 0,
                fullDays: 0,
                halfDays: 0
            };
        }

        studentsMap[l.studentId].totalLeaves++;

        if (l.status === "Approved") {
            studentsMap[l.studentId].approvedLeaves++;

            if (l.type === "Full Day") {
                let d1 = new Date(l.from);
                let d2 = new Date(l.to);
                studentsMap[l.studentId].fullDays +=
                    (d2 - d1) / (1000 * 60 * 60 * 24) + 1;
            }

            if (l.type === "Half Day") {
                studentsMap[l.studentId].halfDays += 1;
            }
        }
    });

    let table = document.getElementById("studentsTable");

    Object.keys(studentsMap).forEach(id => {

        let s = studentsMap[id];

        let totalDays = s.fullDays + (s.halfDays * 0.5);
        let fee = totalDays * rate;

        let row = table.insertRow();

        row.insertCell(0).innerText = id;
        row.insertCell(1).innerText = s.totalLeaves;
        row.insertCell(2).innerText = s.approvedLeaves;
        row.insertCell(3).innerText = totalDays;
        row.insertCell(4).innerText = "₹" + fee;
    });

});