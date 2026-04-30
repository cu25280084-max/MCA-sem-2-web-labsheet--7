document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("sname").value;
    let roll = document.getElementById("roll").value;
    let course = document.getElementById("course").value;
    let email = document.getElementById("semail").value;

    if (name === "" || roll === "" || course === "" || email === "") {
        alert("All fields required");
        return;
    }

    if (!email.includes("@")) {
        alert("Invalid email");
        return;
    }

    let table = document.getElementById("tableBody");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = roll;
    row.insertCell(2).innerHTML = course;
    row.insertCell(3).innerHTML = email;

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.onclick = function() {
        table.deleteRow(row.rowIndex - 1);
    };

    row.insertCell(4).appendChild(delBtn);
});

function resetForm() {
    document.getElementById("studentForm").reset();
}