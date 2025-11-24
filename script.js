// let a = 10;
// let b = 25;
// let c = 18;
if (a < b && a < c) {
  console.log(a);
} else if (b < a && b < c) {
  console.log(b);
} else {
  console.log(c);
}
let dun = 85;
if (dun >= 90) {
  console.log("A");
} else if (dun >= 80) {
  console.log("B");
} else if (dun >= 70) {
  console.log("C");
} else {
  console.log("F");
}
// let num = 823;
// let zuut = Math.floor(num / 100);
// let aravt = Math.floor((num % 100) / 10);
// let negj = num % 10;
// let urjver = zuut * aravt * negj;
// console.log("tsipruudiin urjver" + urjver);
// let jil = 10;
// let sar = 9;
// let jilSar = jil * 12 + sar;
// console.log("Niit " + jilSar + "sar baina");
// let a = 2;
// let b = 9;
// let c = 7;
// let sum = 1;
// if (a % 2 === 1) {
//   sum *= a;
// }
// if (b % 2 === 1) {
//   sum *= b;
// }
// if (c % 2 === 1) {
//   sum *= c;
// }
// console.log(sum);
// let a = 5;
// let b = 9;
// if (a === b) {
//   console.log("Kvadrat");
// } else {
//   console.log("Tegsh untsugt");
// }
let a = 4;
let b = 6;
let c = 7;
function findArea(a, b, c) {
  return a * b * 2 + a * c * 2 + c * b * 2;
}
function perimeter(a, b, c) {
  return 4 * (a + b + c);
}
const areaResult = findArea(a, b, c);
const perimeterResult = perimeter(a, b, c);

if (areaResult > perimeterResult) {
  console.log("Talbai ni perimeterees ih");
} else {
  console.log("Perimeter ni talbaigaas ih");
}
let r = 5;
let pi = 3;
function area(r, pi) {
  return pi * r * r;
}
if (area(r, pi) > 50) {
  console.log("Toirgiin talbai 50 aas ih baina ");
} else {
  console.log("Toirgiin talbai 50 aas baga baina");
}
let x = 7;
if ((x > 3 && x < 10) || x > 15) {
  console.log("True");
} else {
  console.log("False");
}
// let num = 20;
// if (num % 4 == 0 && num % 7 == 0) {
//   console.log("True");
// } else {
//   console.log("False");
// }
let age = 20;
let hasID = true;
if (age >= 18 && hasID) {
  console.log("Orch bolno");
} else {
  console.log("Haalgaa haa gichii mini");
}
let v = 5;
let y = 10;
let z = 15;
let maxNumber = Math.max(v, y, z);
if (maxNumber > 10) {
  console.log("Hamgiin ih too arvaas ih baina");
} else {
  console.log("Hamgiin ih too arvaas baga baina");
}

// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }
// for (let i = 10; i >= 1; i--) {
//   console.log(i);
// }
// for (let i = 3; i <= 100; i++) {
//   if (i % 2 === 1) {
//     console.log(i);
//   }
// }
// let sum = 0;
// for (let i = 1; i <= 50; i++) {
//   sum += i;
// }
for (let i = 1; i <= 10; i++) {
  console.log(`5 x ${i} = ${5 * i}`);
}
for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0) {
    console.log(i);
  }
}
for (let i = 1; i <= 100; i++) {
  console.log(`${i}² = ${i * i}`);
}

for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log(i);
  }
}
// let n = 5;
// let sum = 1;
// for (let i = 1; i <= n; i++) {
//   sum *= i;
// }

// let arr = [3, 8, 1, 9, 4];
// let max = arr[0];

// for (let i = 1; i < arr.length; i++) {
//   if (arr[i] > max) {
//     max = arr[i];
//   }
// }

// console.log("Хамгийн их =", max);
// let arr = [3, 8, 1, 9, 4];
// let min = arr[0];

// for (let i = 1; i < arr.length; i++) {
//   if (arr[i] < min) {
//     min = arr[i];
//   }
// }

// console.log("Хамгийн baga =", min);
// let arr = [3, 8, 11, 25, 4];

// for (let i = 1; i < arr.length; i++) {
//   if (arr[i] > 10) {
//     console.log(arr[i]);
//   }
// }
// let arr = [3, -2, 7, -8, 0, -1];
// let count = 0;
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] < 0) {
//     count++;
//   }
// }
// console.log("Surug toonuudiin too", count);
// let text = "hello";
// let count = 0;

// for (let i = 0; i < text.length; i++) {
//   count++;
// }

// console.log("Үсгийн тоо =", count);
// let num = 8;
// if (num % 3 === 0 && num % 5 === 0) {
//   console.log("FizzBuzz");
// } else if (num % 5 === 0) {
//   console.log("Buzz");
// } else if (num % 3 === 0 && num % 5 === 0) {
//   console.log("Fizz");
// } else {
//   console.log(num);
// }
// let num = 14;
// if (num > 100) {
//   console.log(100);
// } else {
//   console.log(num);
// }
// let n = 20;
// for (let i = 0; i < n; i++) {
//   console.log("Pinecone");
// }

// for (let i = 0; i < 20; i++) {
//   if (i % 2 === 1) {
//     console.log(i);
//   }
// }
for (let i = 0; i < 40; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}
// let sum = 0;
// for (let i = 0; i < 20; i++) {
//   if (i % 2 === 0) {
//     sum += i;
//   }
// }
// console.log("20 hurtelh tegsh toonuudiin niilber", sum);
// let sum = 0;
// for (let i = 0; i < 40; i++) {
//   if (i % 2 === 1) {
//     sum += i;
//   }
// }
// console.log("40 hurtelh sondgoi toonuudiin niilber", sum);
// let sum = 0;
// let n = 22;
// for (let i = 0; i <= n; i++) {
//   sum += i;
// }
// console.log("n toonii niilber :", sum);
// let n = 10;
// let sum = 0;

// for (let i = 0; i < n; i++) {
//   sum += 100;
// }

// console.log(sum); // 1000
// let sum = 1;
// for (let i = 1; i <= 125; i++) {
//   sum *= i;
// }
// console.log(sum);
// let sum = 1;
// for (let i = 1; i <= 125; i++) {
//   if (i % 2 === 1) {
//     sum *= i;
//   }
// }
// console.log(sum);
// let n = 27;
// let sum = 1;
// for (i = 1; i < n; i++) {
//   sum *= i;
// }
// console.log(sum);

// const cars = ["porsche", "bmw", "audi", "nord benz", "byd"];
// console.log(cars.toString());
// const fruits = ["grape", "apple", "orange", "banana", "kiwi"];
// console.log(fruits[0]);
// console.log(fruits[4]);
const shit = ["apple", "banana"];
shit.push("mango");
console.log(shit);
const number = ["1", "2", "3", "4"];
number.pop();
console.log(number);
const numbers2 = ["10", "20", "30"];
numbers2.unshift("5");
console.log(numbers2);
const numbers3 = ["100", "200", "300"];
numbers3.shift();
console.log(numbers3);
const numbers4 = ["1", "2", "3"];
const numbers5 = ["4", "5", "6"];
const numbers6 = numbers4.concat(numbers5);
console.log(numbers6);
const fruits2 = ["apple", "banana", "orange"];
const isBananaHere = fruits2.includes("banana");
console.log(isBananaHere);
const pets = ["cats", "dogs", "bird"];
const dogIndex = pets.indexOf("dogs");
console.log(dogIndex);
const shits2 = ["I", "Love", "Javascript"];
shits2.join(",");
console.log(shits2.join(" "));
const numbers7 = ["10", "20", "30", "40", "50"];
console.log(numbers7.slice(0, 3));
const numbers8 = ["1", "2", "3", "4"];
numbers8.splice(1, 1);
console.log(numbers8);
const numbers9 = ["1", "2", "3", "4", "5"];
console.log(numbers9.reverse());
const fruits3 = ["banana", "apple", "cherry"];
fruits3.sort();
console.log(fruits3);
console.log(Array.isArray(fruits3));
const color = ["red", "blue", "green"];
console.log(color.length);
const numbers10 = ["10", "20", "30"];
numbers10[1] = 25;
console.log(numbers10);
const combine = ["HTML", "CSS"];
const combine2 = ["Javascript", "React"];
const combine3 = combine.concat(combine2);
console.log(combine3.length);
const numbers11 = ["1", "2", "3", "4", "5"];
numbers11.splice(3, 2);
console.log(numbers11);
const numbers12 = ["5", "10", "15", "20"];
numbers12.splice(2, 1);
console.log(numbers12);
const numbers13 = ["100", "200", "300"];
console.log(numbers13.includes("200"));
// let sum = 0;
// for (i = 1; i <= 15; i++) {
//   sum += i;
// }
// console.log(sum);
for (i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}
let num = 5;
for (i = 1; i <= num; i++) {
  if (num % i === 0) {
    console.log(i);
  }
}
// let n = 6; // n-р гишүүн

// let n1 = 0;
// let n2 = 1;

// for (let i = 2; i <= n; i++) {
//   let next = n1 + n2; // дараагийн гишүүн
//   n1 = n2; // урагш шилжих
//   n2 = next;
// }

// const numbers = [5, 12, 8, 30, 7];
// let sum = 0;
// for (let i = 0; i < numbers.length; i++) {
//   sum = sum + numbers[i];
// }
// console.log(`Массивын бүх элементийн нийлбэр: ${sum}`);
// console.log(numbers.maxNumber);
const numbers14 = [45, 12, 88, 30, 91, 5];
let maxValue = numbers14[0];
for (let i = 1; i < numbers14.length; i++) {
  const currentNumber = numbers14[i];
  if (currentNumber > maxValue) {
    maxValue = currentNumber;
  }
}
// console.log(`Массив доторх хамгийн их утга: ${maxValue}`);
// n = 10;
// for (let num = 2; num <= n; num++) {
//   let isPrime = true;

//   for (let i = 2; i <= Math.sqrt(num); i++) {
//     if (num % i === 0) {
//       isPrime = false;
//       break;
//     }
//   }

//   if (isPrime) {
//     console.log(num);
//   }
// }

function reverseNumber(number) {
  const numberAsString = String(number);
  const charArray = numberAsString.split("");

  // 3. Массивыг урвуулан эрэмбэлнэ
  const reversedArray = charArray.reverse();

  // 4. Урвуу массивыг буцааж String болгон нэгтгэнэ
  const reversedString = reversedArray.join(""); // '4321'

  // 5. String-ийг буцааж Number болгож буцаана
  const reversedNumber = parseInt(reversedString, 10); // 4321

  return reversedNumber;
}

// Жишээ:
const input1 = 1234;
const output1 = reverseNumber(input1);
console.log(`Эхний тоо: ${input1} -> Урвуу тоо: ${output1}`); // Үр дүн: 4321

const input2 = 9005;
const output2 = reverseNumber(input2);
console.log(`Эхний тоо: ${input2} -> Урвуу тоо: ${output2}`); // Үр дүн: 5009
function printStarTriangle(N) {
  console.log(`N = ${N} үед одны гурвалжин:`);

  // Гадна давталт: Мөр бүрийг (i) хэвлэх
  for (let i = 1; i <= N; i++) {
    let stars = ""; // Тухайн мөрний оддыг хадгалах хувьсагч

    // Дотор давталт: Одоогийн мөрийн (i) хэмжээтэй тэнцүү тооны од нэмэх
    for (let j = 1; j <= i; j++) {
      stars += "*";
    }

    // Мөрийг консолд хэвлэх
    console.log(stars);
  }
}

// Жишээ 1: N = 4
printStarTriangle(4);
// function arrayNegtgeh(mass1, mass2) {
//   const mass3 = [];
//   for (i = 0; i < mass1.length; i++) {
//     mass3.push(mass1[i]);
//   }
//   for (i = 0; i < mass2.length; i++) {
//     mass3.push(mass2[i]);
//   }
//   return mass3;
// }
const mass1 = [10, 20, 30, 40];
const mass2 = [40, 50, 60, 70];
const resultArray = mass1.concat(mass2);
console.log(`Нэгтгэсэн массив (Шинэ): ${resultArray}`);
let n = 5;
let o = 2;
let sum = 1;
for (i = 1; i <= 5; i++) {
  sum *= o * i;
}
console.log(sum);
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
