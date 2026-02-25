document.addEventListener("DOMContentLoaded", function() {

    const studentId = localStorage.getItem("studentId");

    if (!studentId) {
        alert("Please login first");
        window.location.href = "hostel.html";
        return;
    }

    document.getElementById("studentId").value = studentId;

    document.getElementById("leaveForm").addEventListener("submit", function(e) {

        e.preventDefault();

        const type = document.getElementById("type").value;
        const from = document.getElementById("from").value;
        const to = document.getElementById("to").value;
        const reason = document.getElementById("reason").value;

        if (!type || !from || !to) {
            alert("Please fill all required fields");
            return;
        }

        let leaves = JSON.parse(localStorage.getItem("leaves")) || [];

        leaves.push({
            studentId,
            type,
            from,
            to,
            reason,
            status: "Pending"
        });

        localStorage.setItem("leaves", JSON.stringify(leaves));

        alert("Leave Applied Successfully!");
        window.location.href = "leave_history.html";
    });

});