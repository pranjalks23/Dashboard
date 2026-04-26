function addUser() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!name || !email || !password) {
    alert("Fill all fields");
    return;
  }

  const table = document.getElementById("userTable");
  const rowCount = table.rows.length + 1;

  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${rowCount}</td>
    <td>${name}</td>
    <td>${email}</td>
    <td>******</td>
    <td><button onclick="this.closest('tr').remove()">🗑</button></td>
  `;

  table.appendChild(row);

  // clear form
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("password").value = "";
}