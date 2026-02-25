document.addEventListener("DOMContentLoaded", function () {

    let leaves = JSON.parse(localStorage.getItem("leaves")) || [];
    let studentId = localStorage.getItem("studentId");

    if (!studentId) {
        window.location.href = "hostel.html";
        return;
    }

    let fullDays = 0;
    let halfDays = 0;
    let rate = 150;

    leaves.forEach(l => {

        if (l.studentId === studentId && l.status === "Approved") {

            if (l.type === "Full Day") {
                let d1 = new Date(l.from);
                let d2 = new Date(l.to);
                fullDays += (d2 - d1) / (1000 * 60 * 60 * 24) + 1;
            }

            if (l.type === "Half Day") {
                halfDays += 1;
            }
        }
    });

    let totalDays = fullDays + (halfDays * 0.5);
    let totalAmount = totalDays * rate;

    document.getElementById("fullDays").innerText = fullDays;
    document.getElementById("halfDays").innerText = halfDays;
    document.getElementById("totalDays").innerText = totalDays;
    document.getElementById("amount").innerText = totalAmount;

});