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
const inputBox = document.getElementById("myInput");

const outputText = document.getElementById("output");
inputBox.addEventListener("input", function () {
  const textTyped = inputBox.value;

  outputText.textContent = textTyped;
});
const themeBtn = document.getElementById("themeBtn");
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
const pass = document.getElementById("passInput");
const eyeBtn = document.getElementById("eyeBtn");
eyeBtn.addEventListener("click", function () {
  if (pass.type === "password") {
    pass.type = "text";
    eyeBtn.textContent = "Hide password";
  } else {
    pass.type = "password";
    eyeBtn.textContent = "Show Password";
  }
});
const itemInput = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const shoppingList = document.getElementById("shoppingList"); // The <ul> target

addBtn.addEventListener("click", function () {
  // Get the text from the input, using .trim() to remove extra spaces
  const itemName = itemInput.value.trim();

  // Safety Check: Stop the function if the input is empty
  if (itemName === "") {
    alert("Please enter a valid item name.");
    return;
  }

  // --- The 3 Steps to Adding an Element to the DOM ---

  // 1. CREATE the element (e.g., an <li> tag)
  const listItem = document.createElement("li");

  // 2. CONFIGURE the element (e.g., set its text content)
  listItem.textContent = itemName;

  // 3. APPEND (Insert) the element into its parent
  // The listItem is inserted inside the shoppingList (the <ul>)
  shoppingList.appendChild(listItem);

  // --- Clean Up ---
  itemInput.value = ""; // Clear the text box
  itemInput.focus(); // Put the cursor back in the box (nice user experience!)
});

// DOM Elements
// 🚩 FIX: Declare the global state variables here
let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null; // Holds the setInterval ID
let isRunning = false; // Tracks if the stopwatch is currently running
// ----------------------------------------------------

const display = document.getElementById("display");
const startStopBtn = document.getElementById("startStopBtn");
const resetBtn = document.getElementById("resetBtn");

function stopWatch() {
  seconds++;

  // Check if 60 seconds have passed
  if (seconds / 60 === 1) {
    seconds = 0;
    minutes++;

    // Check if 60 minutes have passed
    if (minutes / 60 === 1) {
      minutes = 0;
      hours++;
    }
  }

  // Format the time (add a leading zero if the number is less than 10)
  let displayHours = hours < 10 ? "0" + hours : hours;
  let displayMinutes = minutes < 10 ? "0" + minutes : minutes;
  let displaySeconds = seconds < 10 ? "0" + seconds : seconds;

  // Update the display element
  display.textContent =
    displayHours + ":" + displayMinutes + ":" + displaySeconds;
}

startStopBtn.addEventListener("click", function () {
  if (isRunning) {
    // If it's running, STOP it:
    clearInterval(timer); // Stops the timer function from running repeatedly
    startStopBtn.textContent = "Start";
    isRunning = false;
  } else {
    // If it's stopped, START it:
    // timer = setInterval(function, milliseconds)
    timer = setInterval(stopWatch, 1000);
    startStopBtn.textContent = "Stop";
    isRunning = true;
  }
});

resetBtn.addEventListener("click", function () {
  // 1. Stop the timer (if running)
  clearInterval(timer);

  // 2. Reset time variables and state
  seconds = 0;
  minutes = 0;
  hours = 0;
  timer = null;
  isRunning = false;

  // 3. Reset the button text and display
  startStopBtn.textContent = "Start";
  display.textContent = "00:00:00";
});
