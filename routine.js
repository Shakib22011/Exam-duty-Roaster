let teachers = JSON.parse(localStorage.getItem("teachers")) || [];
let courses = JSON.parse(localStorage.getItem("courses")) || [];
let rooms = JSON.parse(localStorage.getItem("rooms")) || [];
// let length=rooms.length();

let currentCell = null;
let currentType = "";

/*  DATE  */
function openDate(cell) {
    currentCell = cell;

    let input = document.getElementById("hiddenDate");
    input.value = "";

    if (input.showPicker) input.showPicker();
    else input.click();
}

document.getElementById("hiddenDate").addEventListener("change", function () {
    if (!this.value) return;

    let [y, m, d] = this.value.split("-");

    let dateObj = new Date(y, m - 1, d);
    let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    let dayName = days[dateObj.getDay()];

    let formatted = `${d}/${m}/${y} <br> ${dayName}`;

    currentCell.innerHTML = formatted;

    let row = currentCell.parentElement;
    let next1 = row.nextElementSibling;
    let next2 = next1.nextElementSibling;

    row.dataset.date = `${d}/${m}/${y}`;
    next1.dataset.date = `${d}/${m}/${y}`;
    next2.dataset.date = `${d}/${m}/${y}`;
});

/*  MODAL  */
function openModal(type, cell) {
    currentType = type;
    currentCell = cell;

    let select = document.getElementById("modalSelect");
    select.innerHTML = "";

    let list = [];

    if (type === "course") list = courses;
    else if (type === "room") list = rooms;
    else list = teachers.map(t => t.short);

    list.forEach(item => {
        let opt = document.createElement("option");
        opt.value = item;
        opt.text = item;
        select.appendChild(opt);
    });

    document.getElementById("modal").classList.remove("hidden");
}

/*  SAVE (FULL FIXED CONFLICT)  */
function saveValue() {

    let val = document.getElementById("modalSelect").value;

    let row = currentCell.parentElement;
    let date = row.dataset.date;
    let shift = currentCell.dataset.shift;

    if (!date) return alert("Select date first!");

    let allCells = document.querySelectorAll("td");

    for (let cell of allCells) {

        if (cell === currentCell) continue;

        let cellRow = cell.parentElement;
        let cellDate = cellRow.dataset.date;
        let cellShift = cell.dataset.shift;

        if (!cellDate || !cellShift) continue;

        let cellValue = cell.dataset.value || cell.innerText.trim();
        let type = cell.dataset.type;

        /*  ROOM CONFLICT (FIXED)  */
        if (currentType === "room" && type === "room") {

            if (
                cellValue === val &&
                cellDate === date &&
                cellShift === shift
            ) {
                alert(" Room already used in this date & shift!");
                return;
            }
        }

        /*  COURSE GLOBAL UNIQUE  */
        if (currentType === "course" && type === "course") {

            if (cellValue === val) {
                alert(" This course already assigned anywhere!");
                return;
            }
        }

        /*  TEACHER CONFLICT  */
        if ((currentType === "guard" || currentType === "invigilator") &&
            (type === "guard" || type === "invigilator")) {

            if (
                cellValue === val &&
                cellDate === date &&
                cellShift === shift
            ) {
                alert(" Teacher already assigned in this shift!");
                return;
            }
        }
    }

    /*  UPDATE SUMMARY  */
    let oldVal = currentCell.dataset.value || currentCell.innerText.trim();

    if (oldVal && (currentType === "guard" || currentType === "invigilator")) {
        updateSummary(oldVal, -1);
    }

    currentCell.dataset.value = val;
    currentCell.innerText = val;

    if (currentType === "guard" || currentType === "invigilator") {
        updateSummary(val, +1);
    }

    closeModal();
}
/*  DELETE  */
function deleteValue() {
    let oldVal = currentCell.innerText;

    if (oldVal && (currentType === "guard" || currentType === "invigilator")) {
        updateSummary(oldVal, -1);
    }

    currentCell.innerText = "";
    closeModal();
}

/*  SUMMARY  */
function loadSummary() {
    let table = document.getElementById("summaryTable");

    teachers.forEach(t => {
        let row = document.createElement("tr");

        row.innerHTML = `
            <td data-short="${t.short}">
                ${t.name} (${t.short})
            </td>
            <td>0</td>
        `;

        table.appendChild(row);
    });
}

function updateSummary(short, change) {

    let rows = document.querySelectorAll("#summaryTable tr");

    for (let i = 1; i < rows.length; i++) {
        let cell = rows[i].children[0];

        if (cell.dataset.short === short) {

            let countCell = rows[i].children[1];
            let count = parseInt(countCell.innerText);

            count += change;
            if (count < 0) count = 0;

            countCell.innerText = count;
        }
    }
}

/*  CLOSE  */
function closeModal() {
    document.getElementById("modal").classList.add("hidden");
}

/*  PDF  */

function downloadPDF() {

    const { jsPDF } = window.jspdf;

    let table = document.querySelector(".table_section");
    let lunchCell = document.querySelector(".lunch");

  
    let originalText = lunchCell.innerText;
    lunchCell.innerText = "";

    html2canvas(table).then(canvas => {

        let pdf = new jsPDF('l', 'pt', 'a4');

        let imgWidth = 800;
        let imgHeight = canvas.height * imgWidth / canvas.width;

        let imgData = canvas.toDataURL("image/png");

        pdf.addImage(imgData, 'PNG', 20, 20, imgWidth, imgHeight);

        
        let startX = 450; 
        let startY = 250;
pdf.setFont("courier", "bold");
pdf.setTextColor(0, 0, 0);
         pdf.setFontSize(12);

        for (let i = 0; i < originalText.length; i++) {
            pdf.text(originalText[i], startX, startY + (i * 10));
        }

        pdf.save("routine.pdf");

        
        lunchCell.innerText = originalText;
    });
}

/*  initialize  */
loadSummary();
