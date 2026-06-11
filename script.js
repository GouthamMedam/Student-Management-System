let students =
JSON.parse(localStorage.getItem("students")) || [];

displayStudents();

function addStudent(){

    let name =
    document.getElementById("name").value.trim();

    let age =
    document.getElementById("age").value.trim();

    let course =
    document.getElementById("course").value.trim();

    if(name === "" || age === "" || course === ""){
        alert("Please fill all fields");
        return;
    }

    let student = {
        id: Date.now(),
        name: name,
        age: age,
        course: course
    };

    students.push(student);

    saveData();
    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";
}

function displayStudents(){

    let table =
    document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach((student,index)=>{

        table.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.course}</td>

            <td>
                <button class="edit-btn"
                onclick="editStudent(${index})">
                Edit
                </button>

                <button class="delete-btn"
                onclick="deleteStudent(${index})">
                Delete
                </button>
            </td>
        </tr>
        `;
    });
}

function deleteStudent(index){

    if(confirm("Delete this student?")){
        students.splice(index,1);
        saveData();
        displayStudents();
    }
}

function editStudent(index){

    let newName =
    prompt("Enter new name",students[index].name);

    let newAge =
    prompt("Enter new age",students[index].age);

    let newCourse =
    prompt("Enter new course",students[index].course);

    if(newName && newAge && newCourse){

        students[index].name = newName;
        students[index].age = newAge;
        students[index].course = newCourse;

        saveData();
        displayStudents();
    }
}

function saveData(){

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}