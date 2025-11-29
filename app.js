//Q1
// var multiArray = [[], [], []];

// console.log(multiArray);

// Q2
// var matrix = [
//     [0, 1, 2, 3],
//     [1, 0, 1, 2],
//     [2, 1, 0, 1]
// ];

// console.log("Matrix:");
// for (var i = 0; i < matrix.length; i++) {
//     console.log(matrix[i].join(" "));
// }

// Q3
// for (let i = 1; i <= 10; i++) {
//     console.log(i);
// }


//Q4
// var number = prompt("Enter a number to show its multiplication table:");
// var length = prompt("Enter length of multiplication table:");

// console.log("Multiplication table of " + number + " Length " + length);
// for (var i = 1; i <= length; i++) {
//     console.log(number + " x " + i + " = " + (number * i));
// }

//Q5
// let fruits = ["apple", "banana", "mango", "orange", "strawberry"];
// for (let i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
// }

// console.log(""); 

// for (let i = 0; i < fruits.length; i++) {
//     console.log("Element at index " + i + " is " + fruits[i]);
// }

// Q6
// a. Counting from 1 to 15
// let counting = "";
// for (let i = 1; i <= 15; i++) {
//     counting += i + (i < 15 ? ", " : "");
// }
// console.log("Counting: " + counting);

// // b. Reverse counting from 10 to 1
// let reverseCounting = "";
// for (let i = 10; i >= 1; i--) {
//     reverseCounting += i + (i > 1 ? ", " : "");
// }
// console.log("Reverse counting: " + reverseCounting);

// // c. Even numbers from 0 to 20
// let even = "";
// for (let i = 0; i <= 20; i += 2) {
//     even += i + (i < 20 ? ", " : "");
// }
// console.log("Even: " + even);

// // d. Odd numbers from 1 to 19
// let odd = "";
// for (let i = 1; i < 20; i += 2) {
//     odd += i + (i < 19 ? ", " : "");
// }
// console.log("Odd: " + odd);

// // e. Series with 'k': 2k to 20k
// let series = "";
// for (let i = 2; i <= 20; i += 2) {
//     series += i + "k" + (i < 20 ? ", " : "");
// }
// console.log("Series: " + series);


// Q7
// Array of items
// let A = ["cake", "apple pie", "cookie", "chips", "patties"];

// // Take input from user
// let userInput = prompt("Welcome! What do you want to order?").toLowerCase();

// // Search the array
// let found = false;
// for (let i = 0; i < A.length; i++) {
//     if (A[i].toLowerCase() === userInput) {
//         found = true;
//         break;
//     }
// }

// // Display result
// if (found) {
//     alert(userInput + " is available in our bakery.");
// } else {
//     alert("We are sorry. " + userInput + " is not available in our bakery.");
// }

// Q8
// let A = [24, 53, 78, 91, 12];

// let largest = A[0];

// for (let i = 1; i < A.length; i++) {
//     if (A[i] > largest) {
//         largest = A[i];
//     }
// }
// console.log("The largest number in the array is: " + largest);


// Q9
// let A = [24, 53, 78, 91, 12];

// let smallest = A[0];

// for (let i = 1; i < A.length; i++) {
//     if (A[i] < smallest) {
//         smallest = A[i];
//     }
// }

// console.log("The smallest number in the array is: " + smallest);

// Q10
// console.log("Multiples of 5 from 1 to 100:");
// for (let i = 5; i <= 100; i += 5) {
//     console.log(i);
// }