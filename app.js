// Chapter 17-20

// Q1
// var arrOfArrs = [
//     [0, 1, 2, 3],
//     [1, 0, 1, 2],
//     [2, 1, 0, 1]
// ];

// Q2
// for (let i = 0; i < arrOfArrs.length; i++) {
//     document.write(arrOfArrs[i], "<br>");
// }

// Q3
// for (let i = 1; i <= 10; i++) {
//     document.write(i, "<br>")
// }

// Q4
// var tableNo = +prompt("Enter a Number to show its multiplication Table");
// var tableLength = +prompt("Enter length multiplication Table");

// for (let i = 1; i <= tableLength; i++) {
//     document.write(tableNo , " x ", i, " = ", tableNo * i, "<br>");
// }

// Q5
// var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
// for (let i = 0; i < fruits.length; i++) {
//     document.write(fruits[i], "<br>");
// }
// for (let i = 0; i < fruits.length; i++) {
//     document.write("Element at index ", i, " is ", fruits[i], "<br>");
// }

// Q6

// var numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
// var num = "";
// var len = numbers.length;
// a)
// for (let i = 0; i < 15; i++) {
//     var num = num + numbers[i];
// }
// document.write("Counting: <br><br>", num, "<br><br>");

// b)
// for (let i = 9; i >= 0; i--) {
//     var num = num + numbers[i];
// }
// document.write("Reverse Counting: <br><br>", num);

// c)
// for (let i = 0; i < len; i++) {
//     if (numbers[i] % 2 == 0) {
//         var num = num + numbers[i] + ", ";

//     }
// document.write("Even: <br><br>", num);
// }


// d)
// for (let i = 0; i < len; i++) {
//     if (numbers[i] % 2 !== 0) {
//         var num = num + numbers[i] + ", ";
//     }
// }
// document.write("Odd: <br><br>", num);

// e)
// for (let i = 0; i < len; i++) {
//     if (numbers[i] % 2 == 0) {
//         var num = num + numbers[i] + "k, ";
//     }
// }
// document.write("Series: <br><br>", num);

// Q8
// var numbers = [24, 53, 78, 91, 12];
// const largestNumber = Math.max(...numbers);
// document.write("array items: ", numbers, "<br> the largest number is ", largestNumber);

// Q9
// var numbers = [24, 53, 78, 91, 12];
// const smallestNumber = Math.min(...numbers);
// document.write("array items: ", numbers, "<br> the smallest number is ", smallestNumber);

// Q10
// var multiples = "";
// for (let i = 1; i <= 20; i++) {
//     var multiples = multiples + (5 * i) + ", ";
// }
// document.write(multiples);