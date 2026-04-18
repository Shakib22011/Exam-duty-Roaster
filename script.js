// Load existing data
let teachers = JSON.parse(localStorage.getItem("teachers")) || [];
let courses = JSON.parse(localStorage.getItem("courses")) || [];
let rooms = JSON.parse(localStorage.getItem("rooms")) || [];



function addTeacher() {
    let name = document.getElementById("teacherName").value.trim();
    let short = document.getElementById("shortName").value.trim();

    if (name === "" || short === "") return alert("Fill all fields");

    // Duplicate check
    let exists = teachers.some(t => t.name === name);
    if (exists) return alert("Teacher already exists");
    let exists1=teachers.some(s => s.short === short);
    if(exists1) return alert("shortname already exists");

    teachers.push({ name, short, count: 0 });

    localStorage.setItem("teachers", JSON.stringify(teachers));

    document.getElementById("teacherName").value = "";
    document.getElementById("shortName").value = "";

    renderTeachers();
}

function addCourse() {
    let code = document.getElementById("courseCode").value.trim();

    if (code === "") return alert("Enter course code");

    if (courses.includes(code)) return alert("Course already added");

    courses.push(code);

    localStorage.setItem("courses", JSON.stringify(courses));

    document.getElementById("courseCode").value = "";

    renderCourses();
}

function addRoom() {
    let room = document.getElementById("roomName").value.trim();

    if (room === "") return alert("Enter room");

    if (rooms.includes(room)) return alert("Room already added");

    rooms.push(room);

    localStorage.setItem("rooms", JSON.stringify(rooms));

    document.getElementById("roomName").value = "";

    renderRooms();
}



function deleteTeacher(index) {
    teachers.splice(index, 1);
    localStorage.setItem("teachers", JSON.stringify(teachers));
    renderTeachers();
}

function deleteCourse(index) {
    courses.splice(index, 1);
    localStorage.setItem("courses", JSON.stringify(courses));
    renderCourses();
}

function deleteRoom(index) {
    rooms.splice(index, 1);
    localStorage.setItem("rooms", JSON.stringify(rooms));
    renderRooms();
}



function renderTeachers() {
    let list = document.getElementById("teacherList");

    list.innerHTML = "";

    teachers.forEach((t, index) => {
        let li = document.createElement("li");
        li.innerHTML = `
            ${t.name} (${t.short}) 
            <button onclick="deleteTeacher(${index})">X</button>
        `;
        list.appendChild(li);
    });
}

function renderCourses() {
    let list = document.getElementById("courseList");

    list.innerHTML = "";

    courses.forEach((c, index) => {
        let li = document.createElement("li");
        li.innerHTML = `
            ${c} 
            <button onclick="deleteCourse(${index})">X</button>
        `;
        list.appendChild(li);
    });
}

function renderRooms() {
    let list = document.getElementById("roomList");

    list.innerHTML = "";

    rooms.forEach((r, index) => {
        let li = document.createElement("li");
        li.innerHTML = `
            ${r} 
            <button onclick="deleteRoom(${index})">X</button>
        `;
        list.appendChild(li);
    });
}



function goToRoutine() {
    if (teachers.length === 0 || courses.length === 0 || rooms.length === 0) {
        alert("Please add Teacher, Course and Room first");
        return;
    }
    
     let examCount = document.getElementById("exam_number").value;

    if (!examCount || examCount <= 0) {
        alert("Enter valid exam number");
        return;
    }

    localStorage.setItem("examCount", examCount);

    window.location.href = "routine.html";
}

//  INITIAL LOAD 
renderTeachers();
renderCourses();
renderRooms();
// let length=rooms.length;
// console.log(length);