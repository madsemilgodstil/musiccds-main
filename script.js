"use strict";

// gets the element from the dom
const form = document.getElementById("frmMusicCD");

// finding tbody inside the table where we will create the new rows
const tbody = document.querySelector("table > tbody");

// function > create a new row inside the table
function createTableRow(author, title, year) {
  // creates a new <tr> element
  const tr = document.createElement("tr");
  // the author
  const tdA = document.createElement("td"); // creates <td>
  tdA.textContent = author; // text inside
  const tdT = document.createElement("td");
  tdT.textContent = title;
  const tdY = document.createElement("td");
  tdY.textContent = year;

  // delete button
  const tdD = document.createElement("td"); // new cell to the button
  const btn = document.createElement("button"); // the button
  btn.type = "button";
  btn.textContent = "delete";
  //  click function
  btn.addEventListener("click", () => tr.remove());
  //   puts the button in the last cell
  tdD.appendChild(btn);
  // puts all four cells into the row <tr>
  tr.append(tdA, tdT, tdY, tdD);

  return tr;
}

// listen after submit event
form.addEventListener("submit", (e) => {
  e.preventDefault();
  // reads the values from the inputs
  const author = e.target.txtAuthor.value.trim();
  const title = e.target.txtTitle.value.trim();
  // converts to number
  const year = Number(e.target.txtYear.value);
  // checks all is filled out
  if (!author || !title || !year) return;

  // calls the function that makes the row and add the results
  tbody.appendChild(createTableRow(author, title, year));
  // reset the formular
  e.target.reset();
});
