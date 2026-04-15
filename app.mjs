import { myFilter } from "./utils.mjs";
import { myForEach } from "./utils.mjs";

const students = document.querySelectorAll("p");

// On transforme la NodeList en vrai tableau
const studentArray = [...students];

// On filtre directement les <p> qui ont une note valide
const validStudents = myFilter(studentArray, function (student) {
  return Number(student.dataset.mark);
});

// On trouve la moyenne parmi les étudiants valides

let sum = 0;
myForEach(validStudents, function (student) {
  sum += Number(student.dataset.mark);
});
const average = validStudents.length
  ? (sum / validStudents.length).toFixed(2)
  : "Aucune note";

// On affiche la moyenne
const averageElement = document.getElementById("average");
averageElement.textContent = `Moyenne : ${average}`;
