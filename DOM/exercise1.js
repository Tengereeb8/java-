let count = 0;
const label = document.getElementById("countLabel");
document.getElementById("increaseBtn").addEventListener("click", function () {
  count = count + 1;
  label.textContent = count;
});
document.getElementById("decreaseBtn").addEventListener("click", function () {
  count = count - 1;
  label.textContent = count;
});
document.getElementById("resetBtn").addEventListener("click", function () {
  count = 0;
  label.textContent = count;
});
// 1. Get the INPUT (Source)
const inputBox = document.getElementById("myInput");

// 2. Get the OUTPUT (Destination)
const outputText = document.getElementById("output");

// 3. Add the 'input' listener to the input box.
// This event fires every time the value changes (i.e., every keystroke).
inputBox.addEventListener("input", function () {
  // Get the current value from the input box
  const textTyped = inputBox.value;

  // Set the text of the output span to the value we just got
  outputText.textContent = textTyped;
});
// 1. Get the button
const themeBtn = document.getElementById("themeBtn");

// 2. Select the target element (the entire page body).
// document.body is a built-in DOM element reference.
const body = document.body;

themeBtn.addEventListener("click", function () {
  // THE CORE TOGGLE COMMAND:
  // This method checks if the class "dark-mode" is on the element.
  // If it IS present, it REMOVES it.
  // If it IS NOT present, it ADDS it.
  body.classList.toggle("dark-mode");

  // BONUS: Use an if condition to change the button's text to tell the user what the next click will do.
  if (body.classList.contains("dark-mode")) {
    themeBtn.textContent = "Switch to Light Mode";
  } else {
    themeBtn.textContent = "Switch to Dark Mode";
  }
});
