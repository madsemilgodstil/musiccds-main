"use strict";
// 1) get elements from the dom
const form = document.getElementById("frmMusicCD");
const tbody = document.querySelector("table > tbody");

// 2) here we make the template that we will clone
const rowSkeleton = document.createElement("tr");

rowSkeleton.innerHTML = `
  <td class="author"></td>
  <td class="title"></td>
  <td class="year"></td>
  <td><button class="delete-btn">delete</button></td>
`;

// 3) this is the function that clones the row
function createTableRow(author, title, year) {
  // clone the template, true = copy conetent too
  const clone = rowSkeleton.cloneNode(true);

  // fill the clones cells with the new data
  clone.querySelector(".author").textContent = author;
  clone.querySelector(".title").textContent = title;
  clone.querySelector(".year").textContent = year;

  // find the delete button in the clone
  const btn = clone.querySelector(".delete-btn");
  btn.addEventListener("click", () => clone.remove());

  return clone;
}

// 4) formular > add new row
form.addEventListener("submit", (e) => {
  e.preventDefault();

  // get values from input
  const author = e.target.txtAuthor.value.trim();
  const title = e.target.txtTitle.value.trim();
  const year = e.target.txtYear.value.trim();

  if (!author || !title || !year) return;

  // build new row by cloning the template
  const tr = createTableRow(author, title, year);

  // add the row to the table
  tbody.appendChild(tr);

  // reset the formular
  e.target.reset();
});
