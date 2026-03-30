const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

let students = JSON.parse(localStorage.getItem("students")) || [];

function displayStudents() {
    studentList.innerHTML = "";

    students.forEach((student, index) => {
        let row = `
            <tr>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.course}</td>
                <td><button class="delete-btn" onclick="deleteStudent(${index})">Delete</button></td>
            </tr>
        `;
        studentList.innerHTML += row;
    });

    localStorage.setItem("students", JSON.stringify(students));
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let course = document.getElementById("course").value;

    students.push({ name, email, course });

    form.reset();
    displayStudents();
});

function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
}

displayStudents();