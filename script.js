// Cargar entrenamientos guardados al iniciar
document.addEventListener("DOMContentLoaded", loadTrainings);

const form = document.getElementById("training-form");
const tableBody = document.querySelector("#training-table tbody");

// Guardar un entrenamiento
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const distance = parseFloat(document.getElementById("distance").value);
  const time = document.getElementById("time").value;
  const type = document.getElementById("type").value;
  const notes = document.getElementById("notes").value;

  const pace = calculatePace(distance, time);

  const training = { distance, time, pace, type, notes };

  saveTraining(training);
  addTrainingToTable(training);
  form.reset();
});

// Calcular ritmo (min/km)
function calculatePace(distance, time) {
  const [hours, minutes, seconds] = time.split(":").map(Number);
  const totalMinutes = hours * 60 + minutes + seconds / 60;
  return (totalMinutes / distance).toFixed(2);
}

// Guardar en LocalStorage
function saveTraining(training) {
  let trainings = JSON.parse(localStorage.getItem("trainings")) || [];
  trainings.push(training);
  localStorage.setItem("trainings", JSON.stringify(trainings));
}

// Cargar entrenamientos de LocalStorage
function loadTrainings() {
  let trainings = JSON.parse(localStorage.getItem("trainings")) || [];
  trainings.forEach(addTrainingToTable);
}

// Añadir fila a la tabla
function addTrainingToTable(training) {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${training.distance}</td>
    <td>${training.time}</td>
    <td>${training.pace}</td>
    <td>${training.type}</td>
    <td>${training.notes}</td>
  `;

  tableBody.appendChild(row);
}
