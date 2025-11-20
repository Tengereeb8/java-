// document.getElementById("myButton3").addEventListener("click", function () {
//   const item = document.getElementById("door3");
//   item.textContent = "Haalgaa Haa Gichii mini";
//   item.style.backgroundColor = "cyan";
// });
// document.getElementById("myButton2").addEventListener("click", function () {
//   const item = document.getElementById("door2");
//   item.textContent = "Songuuliin surtalchilgaa";
//   item.style.backgroundColor = "cyan";
// });
// document.getElementById("myButton").addEventListener("click", function () {
//   const item = document.getElementById("door1");
//   item.textContent = "Hurgelt baina";
//   item.style.backgroundColor = "cyan";
// });
// --- BUTTON 3 ---
document.getElementById("myButton3").addEventListener("click", function () {
  const item = document.getElementById("door3");

  // Check: Is it already Cyan?
  if (item.style.backgroundColor === "cyan") {
    // REVERT (Go back to start)
    item.textContent = "Door 3"; // <--- Put your original HTML text here
    item.style.backgroundColor = ""; // Removes the color
  } else {
    // CHANGE
    item.textContent = "Haalgaa Haa Gichii mini";
    item.style.backgroundColor = "cyan";
  }
});

// --- BUTTON 2 ---
document.getElementById("myButton2").addEventListener("click", function () {
  const item = document.getElementById("door2");

  if (item.style.backgroundColor === "cyan") {
    // REVERT
    item.textContent = "Door 2"; // <--- Put your original HTML text here
    item.style.backgroundColor = "";
  } else {
    // CHANGE
    item.textContent = "Songuuliin surtalchilgaa";
    item.style.backgroundColor = "cyan";
  }
});

// --- BUTTON 1 ---
document.getElementById("myButton").addEventListener("click", function () {
  const item = document.getElementById("door1");

  if (item.style.backgroundColor === "cyan") {
    // REVERT
    item.textContent = ""; // <--- Put your original HTML text here
    item.style.backgroundColor = "";
  } else {
    // CHANGE
    item.textContent = "Hurgelt ";
    item.style.backgroundColor = "cyan";
  }
});
