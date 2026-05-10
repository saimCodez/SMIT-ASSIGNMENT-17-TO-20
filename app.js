// TASK 1
// var arr = [[]]

// TASK 2
// var arr = [
//     [0,1,2,3],
//     [1,0,1,2],
//     [2,1,0,1]
// ]
// console.log(arr)

// TASK 3
// for(var i = 1; i <=10; i++){
//     document.write(i + "<br>")
// }

// TASK 4
// var askTable = +prompt("Enter a number to show its multiplication table");
// var askLength = +prompt("Enter Length of multiplication table");

// for (var i = 1; i <= askLength; i++) {
//   document.write(askTable + "x" + i + "=" + askTable * i + "<br/>");
// }

// TASK 5
// var arr = ["apple", "banana", "Mango", "orange", "Starwberry"];

// for(var i = 0; i < arr.length; i++){
//     document.write(arr[i] + "<br>");
// }

// for (var j =0; j < arr.length; j++){
//     document.write("Element at Index " + j + " is " + arr[j] + "<br>");
// }

// TASK 6
// document.write("<b>Counting <br></b>");
// for (var i = 0; i <= 15; i++) {
//   document.write(i + ",");
// }
// document.write("<hr>");
// document.write("<b>Reverse Counting <br></b>");
// for (var i = 10; i >= 0; i--) {
//   document.write(i + ",");
// }
// document.write("<hr>");
// document.write("<b>Even Numbers <br></b>");
// for (var i = 0; i <= 20; i = i + 2) {
//   document.write(i + ",");
// }
// document.write("<hr>");
// document.write("<b>Odd Numbers <br></b>");
// for (var i = 1; i <= 20; i = i + 2) {
//   document.write(i + ",");
// }
// document.write("<hr>");
// document.write("<b>SERIES <br></b>");
// for (var i = 2; i <= 20; i = i + 2) {
//   document.write(i + "K,");
// }

// TASK 7
// var A = ["cake", "apple pie", "cookie", "chips", "patties"];
// var userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
// var foundItem = false;
// var foundIndex = 0;
// for (var i = 0; i < A.length; i++) {
//   if (userInput == A[i]) {
//     foundItem = true;
//     foundIndex = i;
//     break
//   }
// }
// if (foundItem == true) {
//   document.write(userInput +" is available at index " + foundIndex + " in our bakery "+"<br/>");
// } else {
//   document.write("We are sorry, " + userInput + " is not available in our bakery." + "<br/>");
// }

// TASK 8
// var Arr = [24, 53, 78, 91, 12,];

// var largestNumber = Arr[0];

// for (var i = 0; i < Arr.length; i++) {
//     if(largestNumber < Arr[i]){
//         largestNumber = Arr[i];
//     }
// }
// document.write("Array items: "+Arr+ "<br/>");
// document.write("The largest number is: " + largestNumber);

// TASK 9
// var Arr = [24, 53, 78, 91, 12,];

// var smallestNumber = Arr[0];

// for (var i = 0; i < Arr.length; i++) {
//     if(smallestNumber > Arr[i]){
//         smallestNumber = Arr[i];
//     }
// }
// document.write("Array items: "+Arr+ "<br/>");
// document.write("The smallest number is: " + smallestNumber);

// TASK 10
// for(var i = 5; i <= 100; i= i + 5){
//     document.write(i + "<br>");
// }
