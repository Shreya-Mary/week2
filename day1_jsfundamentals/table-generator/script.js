function generateTable() {
  let num = Number(document.getElementById("num").value);
  let table = "";

  for (let i = 1; i <= 10; i++) {
    table += `${num} x ${i} = ${num * i}<br>`;
  }

  document.getElementById("table").innerHTML = table;
}
