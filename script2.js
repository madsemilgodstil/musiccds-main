"use strict";
const form = document.getElementById("frmMusicCD");

const tbody = document.querySelector("table > tbody");

function createTableRow(author, title, year) {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${author}</td>
    <td>${title}</td>
    <td>${year}</td>
    <td><button class="delete-btn">delete</button></td>
  `;

  const btn = tr.querySelector(".delete-btn");
  btn.addEventListener("click", () => tr.remove());

  return tr;
}

// listen after submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const author = e.target.txtAuthor.value.trim();
  const title = e.target.txtTitle.value.trim();
  const year = e.target.txtYear.value.trim();

  if (!author || !title || !year) return;

  const tr = createTableRow(author, title, year);
  tbody.appendChild(tr);

  e.target.reset();
});
