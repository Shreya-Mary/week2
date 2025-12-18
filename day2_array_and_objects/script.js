let students = [
  { name: "Anna", marks: 85 },
  { name: "John", marks: 42 },
  { name: "Mary", marks: 90 },
  { name: "David", marks: 35 }
];

let container = document.getElementById("studentCards");

for (let i = 0; i < students.length; i++) {
  let student = students[i];

  let card = document.createElement("div");
  card.className = "card";

  let status = student.marks >= 40 ? "Pass" : "Fail";
  let statusClass = student.marks >= 40 ? "pass" : "fail";

  card.innerHTML = `
    <div>
      <div class="name">${student.name}</div>
      <div class="marks">Marks: ${student.marks}</div>
    </div>
    <div class="${statusClass}">${status}</div>
  `;

  container.appendChild(card);
}
