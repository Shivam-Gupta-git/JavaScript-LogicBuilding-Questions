/**---------Q.1 
 Write a JavaScript program that creates a simple JavaScript program that manipulates strings using various string methods. 
 --------------*/
// let conctString = (str1, str2) => {
//   let concat = str1.concat(str2)
//   return concat;
//   }

//   console.log(conctString("Hello", "World"));

//   let findInder = (str1, str2) => {
//   let findIndex = str1.concat(str2);
//   return findIndex.indexOf("World")
//   }
//   console.log(findInder("Hello", "World"));

/**---------Q.2 
 Write a program to calculate the area of the rectangle for the given dimension (len and wid). Store the area in the result variable. 
 ----------*/
// let areaOfRectangle = (len, wid)=>{
// let result = len * wid;
// return result;
// }

// console.log(areaOfRectangle(5, 5));

/**-----------Q.3 
 solve this problem 
 -----------*/
// let x = 7;
// let y = 2;
// console.log(x ** y);

/**---------------Q.4 
 Now build a calculator application, and we have to implement basic arithmetic operations. Write a JavaScript program that takes two numbers as input, performs addition, subtraction, multiplication, and division, and displays the results. 
 --------------*/
// let addition = (num1, num2) => {
//   let answer;
//   answer = parseFloat(num1) + parseFloat(num2);
//   return answer;
// };

// let subtraction = (num1, num2) => {
//   let answer;
//   answer = num1 - num2;
//   return answer;
// };

// let multiplication = (num1, num2) => {
//   let answer;
//   answer = num1 * num2;
//   return answer;
// };

// let division = (num1, num2) => {
//   let answer;
//   answer = num1 / num2;
//   return answer;
// }

// console.log(addition(4, 2));
// console.log(subtraction(4, 2));
// console.log(multiplication(4, 2));
// console.log(division(4, 2));

/**-------------Q.5 
 Develop a program to calculate the area of a triangle. The program takes the base and height of a triangle as input and calculates the area using the appropriate arithmetic operators for multiplication and division. 
 -----------*/
// let areaOfTriangle = (base, height) => {
//   let result;
//   result = 1/2 * base * height;
//   return result
// }

// console.log(areaOfTriangle(10, 20));

/**------------Q.6 
 find the output 
 --------------*/
// let x = "2";
// let y = 5;
// let result = x * y;
// console.log(typeof(result)); // Number

// console.log(result === 10); // true

/**-----Q.7 
 Create a simple online shopping discount calculator. The program should take the input for the original price of a product and the discount percentage. It should then calculate and display the final discounted price. 
 -------*/
// let shoppingDiscountCalculator = (original_price, discount_percentage) => {
//   let price = parseFloat(original_price);
//   let discount = parseFloat(discount_percentage);

//   let discount_Amount = (price * discount) / 100;
//   let answer;
  
//   answer = price - discount_Amount;
//   return answer;

// }
// console.log(shoppingDiscountCalculator("50.75", "15.5"));

/**-----Q.8 
 calculate the fahrenheit and display ishot or not */
// let temperatureInCelcius = (celsius)=> {
// let fahrenheit;
// fahrenheit = (celsius * 9/5) + 32;
// let ishot;
// ishot = fahrenheit > 86;
// return ishot;
// }

// console.log(temperatureInCelcius(35));

/**-----Q.9 
 Write a JavaScript function named checkEligibility that takes an integer input age and checks if the user's age meets the eligibility criteria. The function should return a string indicating whether access is "granted" or "denied" based on the following conditions 
 -----*/
// let checkEligibility = (age) => {
// let answer; 
// if(age >= 18){
//   answer = "granted"
// }else{
//   answer = "denied"
// }
// return answer
// }
// console.log(checkEligibility(15));

/**------Q.10 
 You are developing an online shopping website, and you want to implement a discount system based on the total purchase amount. Write a JavaScript program using if statements and operators that calculate and display the total cost after applying a discount. The discount rules are as follows: 
 ------*/
// let discountCalculator = (totalAmount) => {
// let answer;
// let discount;
// if(totalAmount >= 100){
//    discount = totalAmount * (10/100);
//    answer = totalAmount - discount;
// }else if(totalAmount>= 50 && totalAmount < 99.99){
//  discount = totalAmount * (5/100);
//  answer = totalAmount - discount;
// }else{
//   answer = "no discount"
// }
// return answer
// }

// console.log(discountCalculator(200));
// console.log(discountCalculator(80));

/**----Q.11 
 find the discount 
 -------*/
// let dis = (amount) => {
//   let result;
//   let disAmount;
//   disAmount = amount * (10/100);
//   result = amount - disAmount;
//   return result
// }

/**-----Q.12 
 You are required to implement a grading system for a school based on the marks obtained by students in a test. The goal is to write a JavaScript program that determines the grade of a student using conditional statements. -----*/

// function main(marks) {

//   let result;

//   if (marks >= 90) {
//     result = "A";
//   } else if (marks >= 80) {
//     result = "B";
//   } else if (marks >= 70) {
//     result = "C";
//   } else if (marks >= 60) {
//     result = "D";
//   } else {
//     result = "F";
//   }

//   return result;

// }

// console.log(main(89));
// console.log(main(93));

/**-----Q.13 
 Email Validation Solution 
 ----------*/
// let email = "asa@gmail.io"
// let emailLength = email.length;

// let dotIndex = email.lastIndexOf(".")

// let atIndex = email.lastIndexOf('@')

// let lastIndex = emailLength - 1;

// if(emailLength < 11 || 
//   lastIndex - dotIndex < 2 || 
//   lastIndex - dotIndex > 3 || 
//   dotIndex - atIndex < 3){
//     console.log("Invalid Email");
//   }else{
//     console.log("valid email");
//   }

/**----Q.14 
 You have already completed the email validation program using "||" operator. Now modify the code and rewrite the conditions to validate the email using the "&&" operator.

Additionally, include one more condition that: Email should have at least 3 characters before “@.”

If the email is valid, store the value of the email in the result variable with a welcome message. If the email is invalid, store the string "invalid email" in the result variable. 
------*/
// function main(email) {
//   let result;
//   // Step 1: Find the index of @
//   let atIndex = email.indexOf("@");

//   // Step 2: Find the index of the last dot
//   let dotIndex = email.lastIndexOf(".");

//   // Step 3: Calculate email length
//   let emailLength = email.length;

//   // Step 4: Validate email
//   if (
//     atIndex >= 3 &&
//     dotIndex - atIndex >= 4 &&
//     emailLength - dotIndex - 1 >= 2 &&
//     emailLength - dotIndex - 1 <= 3 &&
//     atIndex !== -1 &&
//     dotIndex > atIndex
//   ) {
//     result = "Welcome " + email + " to our site";
//   } else {
//     result = "invalid email";
//   }
//   return result;
// }

/**-------Q.15 
Problem statement
Write a program that checks whether a given year is a leap year. The program should follow specific rules to determine if a year is a leap year and store the result as a boolean value (true or false) in a variable named answer. 

Check the following conditions to check if a given year is a leap year or not:
Condition 1: If a year is divisible by 4, it is a leap year.
Condition 2: If a year is divisible by 100, it is not a leap year.
Condition 3: If a year is divisible by 400, it is a leap year even though it is divisible by 100.
-------*/
// let leapYear = (year) => {
// let answer;

// if(year % 400 === 0){
//  answer = true;
// }else if(year % 100 === 0){
//   answer = false
// }else if(year % 4 === 0){
//   answer = true
// }else{
//   answer = false
// }
// return answer
// }

// console.log(leapYear(2013));
// console.log(leapYear(2004));
// console.log(leapYear(2100));

/**------Q.16 
Problem statement
Create a program that takes a customer's coffee order as input, converts the input to lowercase, and uses a switch statement to handle different coffee types. The program should calculate the price based on the selected coffee type and store the result in a variable named " answer."

The coffee types and their prices are as follows:
Regular: $2.50
Latte: $3.50
Cappuccino: $4.00
Espresso: $2.50
--------*/
// let coffeeMatchine = (coffeeType) => {
// let answer;
// coffeeType = coffeeType.toLowerCase();

// switch(coffeeType){
//   case "regular" : answer = '$2.50';
//   break;

//   case 'latte' : answer = '$3.50';
//   break;

//   case 'cappuccino' : answer = '$4.00';
//   break;

//   case 'espresso' : answer = '$2.50';
//   break;

//   default : answer = "Invalid coffee type";
// }
// return answer;
// }
// console.log(coffeeMatchine("ESPRESSO"));

/**-----Q17.  
what will be the output ? 
--------*/
// let flag;

// let num = flag ? 100 : 200;
// console.log(num); // 200

/**------Q18.
 You are tasked with creating a program that calculates the sum of even numbers up to a given limit. Write a JavaScript function using a for loop that takes a positive integer as input and returns the sum of all even numbers from 1 up to that integer. 
--------*/
// let sumOfEvenNumber = (num) => {
//   let result = 0;
//   for(let i = 1; i <= num; i++){
//     if(i % 2 == 0){
//       result += i
//     }
//   }
//   return result;
// }
// console.log(sumOfEvenNumber(6));

/**------Q19.
 You are building a program to calculate the factorial of a given positive integer. The factorial of a non-negative integer n is the product of all positive integers less than or equal to n. Write a JavaScript function using a for loop that takes a positive integer as input and returns its factorial.
---------*/
// let findFactorial = (num) => {
//   let result = 1;
//   for(let i = 1; i <= num; i++){
//     result *= i;
//   }
//   return result
// }
// console.log(findFactorial(5));

/**-----Q.20 
Print even or odd
--------*/
// Case 1:
// let findEven = (num) => {
//   for (let i = 1; i <= num; i++) {
//     if (i % 2 === 0) {
//       console.log(i);
//     }
//   }
// };

// findEven(50);

// case 2:
// let findEven = (num) => {
//   let result = [];
//   for(let i = 1; i <= num; i++){
//     if(i % 2 === 0){
//       result.push(i);
//     }
//   }
//   return result;
// }
// console.log(findEven(10));

/**-----Q.21 
prime or not
----------*/
// let checkPrime = (num) => {
//   let isPrime = true;
//   if(num <= 1){
//     isPrime = false
//   }else{
//     for(let i = 2; i < num; i++){
//       if(num % i === 0){
//         isPrime = false;
//         break;
//       }
//     }
//   }
//   if(isPrime){
//     return "Prime Number"
//   }else{
//     return "Not Prime Number"
//   }
// }

// console.log(checkPrime(10));

/**-----Q.22 Composite Number -------*/
// let checkComposite = (num) => {
//   let isComposite = false;
//   if(num <= 1){
//     return false;
//   }else{
//    for(let i = 2; i < num; i++){
//     if(num % i === 0){
//       return true
//     }
//    }
//   }
//   return isComposite;
// }

// console.log(checkComposite(4));

// console.log(checkComposite(7));

// console.log(checkComposite(9));

// console.log(checkComposite(1));

/**------Q.23 
Create a Compound Interest program that calculates the total amount accumulated after a certain period based on the following attributes:
a. principalAmount: The principal value deposited

b. annualInterestRate: Interest rate per year(expressed as a decimal).

c.  numberOfYears: Period for which interest has to be given. 
*/
// let compoundInterest = (principalAmount, annualInterestRate, numberOfYears) => {
//   let answer = principalAmount;
//   let year = 1;

//   while (year <= numberOfYears) {
//     let interest = annualInterestRate * answer;

//     answer += interest;

//     year++;
//   }

//   return answer;
// };

// console.log(compoundInterest(500, 0.08, 5));

/**---------Q.24 
Sum of all prime numbers
-----------*/
// let sumOfPrimeNumbers = (num) => {
// let answer = 0;
// for (i = 2; i <= num; i++){
//   let isPrime = true;
//   for(j = 2; j < i; j++){
//     if(i % j === 0){
//       isPrime = false;
//       break;
//     }
//   }
//   if(isPrime){
//     answer += i
//   }
// }
// return answer;
// }
// console.log(sumOfPrimeNumbers(50));

/**--------Q.25 
You run an e-commerce website where you offer different discounts based on the amount purchased by the customer.
Create a program that calculates the discount offer depending on the given amount and stores the calculated discount in the discount variable
----------*/
// let calculator = (amount) => {
//   let discount;
//   switch(true){
//     case (typeof amount !== 'number' || amount < 0 || !Number.isFinite(amount)) : 
//     discount = "Invalid Input.";
//     break;

//     case (amount < 500) :
//       discount = "No Discount.";
//       break;

//     case (amount >= 500 && amount < 1000) :
//       discount = "10% Discount.";
//       break;
//     case (amount >= 1000 && amount < 2000) :
//       discount = "20% Discount.";
//       break;
//     case (amount >= 2000 && amount < 4000) :
//       discount = "30% Discount.";
//       break;
//     case (amount >= 4000 && amount < 5000) :
//       discount = "40% Discount.";
//     case (amount >= 5000) :
//       discount = "50% Discount.";        
//   }
//   return discount;
// }

// console.log(calculator(400));

/**--------Q.26
Write a function (already given in the starter code as 'main') to determine if a patient has a fever based on their body temperature. The temperature is given in Fahrenheit, and you need to convert it to Celsius to make the determination.
 */
// function main(tempF) {
//   let result;
//   // Step 1: Convert Fahrenheit to Celsius
//   let convertedCelsius = (tempF - 32) * 5 / 9;
//   // Step 2: Check temperature
//   if (convertedCelsius >= 37) {
//     result = `You have a fever! Your temperature is ${convertedCelsius.toFixed(1)}°C.`;
//   } else {
//     result = `You don't have a fever! Your temperature is ${convertedCelsius.toFixed(1)}°C.`;
//   }
//   return result;
// }


/**-------Q.27 
You are given a positive integer num. Your task is to calculate the sum of all its factors and store this sum in the variable answer. A factor is a number that divides num without leaving any remainder.
*/
// function sumOfFactorial(num) {
//   let answer = 0;
//   for (let i = 1; i <= num; i++) {
//       if (num % i === 0) {
//           answer += i;
//       }
//   }
//   return answer;
// }
// console.log(sumOfFactorial(6));

/**--------Q.27 
 Create a JavaScript function called lastDigit that takes two numbers, num1 and num2, as arguments. The function should determine whether the last digit of both numbers is equal. If the last digits are equal, the function should return true; otherwise, it should return false.
--------*/
// function lastDigit (num1, num2){
//  let lastNum1 = num1 % 10;
//  let lastNum2 = num2 % 10;
//  if(lastNum1 === lastNum2){
//   return true
//  }else{
//   return false
//  }
// }

// console.log(lastDigit(29, 19)); // true
// console.log(lastDigit(12, 24)); // false

/**------Q.28
 Develop a JavaScript function called commonDigits that accepts two positive integers, num1, and num2, as parameters. The function should determine whether the numbers have an equal number of digits or not. If they have an equal number of digits then store true in the answer else store false.
*/
// function  commonDigits(num1, num2) {
//   let numOfDigit1 = String(num1).length;
//   let numOfDigit2 = String(num2).length;
//   if(numOfDigit1 === numOfDigit2){
//     return true;
//   }else{
//     return false
//   }
// }
// console.log(commonDigits(78574, 78392));
// console.log(commonDigits(74847, 781));

/**-------Q.29 
calculate Occurrences of character....................
*/
// let str = "JavaScript is an amazing language";
// let charToFind = 'a'

// function countChar (str, char){
//   let charCount = 0;
//   for(let i = 0; i < str.length; i++){
//     if(str.charAt(i) === char){
//       charCount++;
//     }
//   }
//   console.log(`Occurrences of character ${char} is: ${charCount}`);
// }

// countChar(str, charToFind);

/**-------Q.30 
calcalculate number of words present in the string
----------*/
// let str = "JavaScript is an amazing language";
// let wordsCount = 0;
// for(let i = 0; i < str.length; i++){
//   if(str.charAt(i) === ' '){
//     continue
//   }else{
//     wordsCount++;
//   }
// }
// console.log(`Number of words who pesent in string is ${wordsCount}`);

/**-------Q.31 
 You're building a basic expense tracker program. The idea is to add new expenses, provided as a number, to the existing array of expenses. After doing this, the program should give you the updated array.
-----------*/
// let originalExpenseArray = [340, 567, 434, 653];
// let newExpense = 543;

// function addExpense (originalExpenseArray, newExpense){
//   originalExpenseArray.push(newExpense);
//   return originalExpenseArray;
// }

// addExpense(originalExpenseArray, newExpense);
// console.log(originalExpenseArray);

/**-------Q.32 
Design a JavaScript function named findDuplicate to identify and extract all duplicate elements from an array. The function should accept an array as a parameter and create a new array containing only the duplicate elements found in the input array. The resulting array should be returned.
*/
// let arr = [4,56,54,3,56,36,54];

// function findDuplicate(arr){
//   let duplicateArr = [];
// for(let i = 0; i < arr.length; i++){
//   for(let j = i+1; j < arr.length; j++){
//     if(arr[i] === arr[j] && !duplicateArr.includes(arr[i])){
//       duplicateArr.push(arr[i])
//     }
//   }
// }
// return duplicateArr;
// }

// console.log(findDuplicate(arr));

/**------Q. 33 
You have been provided with two arrays your task is to merge both arrays while removing the duplicate elements from the merged array.
*/
// arr1= [1,2,3,4,5,6,7];
// arr2 = [5,6,7,8,9];

// function mergeArray(arr1, arr2){
//   let mergeArray = arr1.concat(arr2);
//   let uniqueArray = [];
//   for(let i = 0; i < mergeArray.length; i++){
//     if(!uniqueArray.includes(mergeArray[i])){
//      uniqueArray.push(mergeArray[i])
//     }
//   }
//   return uniqueArray;
// }

// console.log(mergeArray(arr1, arr2));


/**--------Q. 34 
You are tasked with creating a program that processes an array of positive integers. Your goal is to find the sum of all even numbers in the array, but you need to implement a special condition: if you encounter a number that is a multiple of 5, you should skip it and move on to the next element without including it in the sum.
*/
// function sumOfArray(arr){
//   let evenNumArr = [];
//   let sumOfEvenNum = 0 
//   for(let i = 0; i < arr.length; i++){
//     if(arr[i] % 2 === 0){
//       evenNumArr.push(arr[i])
//     }
//   }
//   for(let i = 0; i < evenNumArr.length; i++){
//     if(evenNumArr[i] % 5 !== 0){
//       sumOfEvenNum += evenNumArr[i];
//     }
//   }
//    return sumOfEvenNum;
// }
// console.log(sumOfArray([1,6,8,3,5,20,10]));

/**--------Q. 35
 You are assigned the task of developing a program to count the number of words in a given string. Count and return the number of words present in the string.
*/
// function conutWords(words){
//   let count = 0;
// for(let i = 0; i < words.length; i++){
//    if(words[i] !== ' ' && (i === 0 || words[i - 1] === ' ')){
//      count++
//    }
// }
// return count;
// }

// console.log(conutWords('I am a Ninja Coder'));

/**-------Q. 36 
You have been given an array and a number. Your task is to find the number in the array and return the index of that number. If the element is not present in the array return -1
*/
// function findTheNumber(arr, element){
//   let answer = -1;
//   for(let i = 0; i < arr.length; i++){
//    if(arr[i] === element){
//     answer = i
//    }
//   }
//   return answer;
// }
// console.log(findTheNumber([23,43,67,89,62,29], 67));

/**-------Q.37 
 You have been given a string your task is to reverse and return the updated string
*/
// function reverseString(str){
//   let reverseStr = '';
//   for(let i = str.length - 1; i >= 0; i--){
//     reverseStr += str[i]
//   }
//    return reverseStr;
// }
// console.log(reverseString('Hello'));

/**-------Q.38
what will be the output of this
 */
// function multiply(a, b) {
//   return a*b;
// };
// console.log(multiply); //f multiply(a,b){return a*b;}

/**----------Q.39 
What will be the output
*/
// function outer(){
//   let x = 10;
//   if(true){
//     let y = 20;
//     var z = 30;
//     console.log(x + y + z);
//   }
//   console.log(x + y + z);
// }
// outer() // 60 ReferenceError: y is not defined

/**----------Q.40 
What will be the output
*/
// let result = (()=> {
//   let x = 5;
//   return ()=> {
//     x += 1;
//     return x
//   }
// })();
// console.log(result); // [Function (anonymous)]

/**----------Q.41 
What will be the output
*/
// var x = 10;
// (function(){
//   console.log(x);
// })(); //10

/**----------Q.42 
What will be the output
*/
// var counter = (function(){
//   var count = 0;
//   return {
//     increment: function(){
//       count ++;
//     },
//     getCount: function(){
//       return count;
//     }
//   }
// })();

// counter.increment();
// counter.increment();
// console.log(counter.getCount()); // 2

/**--------Q.43 
Create a Counter system using an Immediately Invoked Function Expression (IIFE) to encapsulate a private variable and provide methods to interact with it. The system should include two methods, increment and decrement, which will increase and decrease the count respectively and return messages displaying the updated count.
*/
// function main() {
//   const counter = (function () {

//     // Define the private variable
//     let count = 0;

//     // Define the Increment function
//     let increment = function () {
//       count++;
//       return `Count after increment: ${count}`;
//     };

//     // Define the Decrement function
//     let decrement = function () {
//       count--;
//       return `Count after decrement: ${count}`;
//     };

//     // Return both functions
//     return {
//       increment,
//       decrement
//     };

//   })();

//   return counter;
// }

// main();


/**------Q.44
In the given code removeVowels is an impure function that is used to remove all the vowels from the value property of obj.

But the removeVowels modify the original object and you don't want that.

Refactor the code to make it a pure function so that instead of modifying the original object, it returns a new Object with a modified value.
*/
// function removeVowels(obj) {
//   let newObj = {
//     ...obj,
//     value: obj.value.replace(/[aeiou]/gi, "")
//   };

//   return newObj;
// }

// let strObj = { value: "Hello World" };

// let newObj = removeVowels(strObj);

// console.log(strObj.value); // Hello World
// console.log(newObj.value); // Hll Wrld

/**------------Q.45
1. Implement the customMap function without using any built-in higher-order functions (like map, forEach, etc.).
2. The function should take in two parameters: array (an array of numbers) and callbackFn (A function that takes a number as an argument and returns a transformed number.).
3. The customMap function should iterate over each element of the input array.
4. For each element, it should apply the callbackFn to generate a modified value.
6. The modified values should be stored in a new array, which will be returned after all elements have been processed.
7. The customMap function should return the new array containing all the modified values.
8. The callbackFn could be anything, for e.g., square(a function that returns the square of the number passes to it), double(a function that returns the double of a number), etc.
 */
// function main(){
//   const arr = [2, 4, 6, 2, 7, 8];

//   function customeMap(arr, callback){
//     let newArr = [];
//     for(let i = 0; i < arr.length; i++){
//       let result = callback(arr[i]);

//       newArr.push(result);
//       return newArr;
//     }
//   }
//   return customeMap
// }

// const customMap = main();

// function square(num) {

//   return num * num;

// }

// console.log(customMap([2, 3, 4], square));


/**---------------Q.46
Problem statement
Write a curried function called applyDiscount to calculate the discounted price of a product. The outer function should take the discount percentage as a parameter, and it should return an inner function that accepts the price of the product. The inner function should calculate and return the discounted price rounded to two decimal places.

Use currying to create reusable discount functions, such as a 10% discount or a 50% discount, that can be applied to multiple products.

Expected Input
const tenPercentOff = applyDiscount(10);
tenPercentOff(100);
tenPercentOff(200);
const fiftyPercentOff = applyDiscount(50);
fiftyPercentOff(100);
fiftyPercentOff(300);
Expected Output:
90.00
180.00
50.00
150.00

Test Cases:
Verify that the applyDiscount function is properly defined and available.
Check if the curried function returns an inner function
Check the calculation of discounted price for 10%, 20%, 50%, etc. discounts.

Note:
The returned price should always be rounded to two decimal places using the toFixed(2) method.
Ensure the outer function returns an inner function, demonstrating the concept of currying.
Use the scaffold file provided as the starting point to implement the solution.
 */
// function applyDiscount(discountPercentage) {
//   // Return an inner function
//   return function (price) {
//     // Calculate discount amount
//     let discountAmount = (price * discountPercentage) / 100;
//     // Calculate final price
//     let discountedPrice = price - discountAmount;
//     return discountedPrice.toFixed(2);
//   };

// }

// // Example usage
// const tenPercentOff = applyDiscount(10);
// console.log(tenPercentOff(100)); // 90.00
// console.log(tenPercentOff(200)); // 180.00

// const fiftyPercentOff = applyDiscount(50);
// console.log(fiftyPercentOff(100)); // 50.00
// console.log(fiftyPercentOff(300)); // 150.00

/**---------------Q.47
Problem statement
Write a JavaScript function to find the highest score in an array of student scores. This task involves using the reduce method to iterate through the array and determine the maximum score.

Complete the findHighestScore function that takes an array of scores as input.
Use the reduce method to find the highest score in the array.
Ensure your logic handles edge cases, such as arrays with only one element or duplicate highest scores.
Return the highest score as the output.

Expected Input:
[85, 90, 78, 88, 76, 95, 89]
Expected Output:
95

Test Cases:
Ensure the function correctly identifies the maximum score from an array of multiple scores.
Validate that the function returns the only score in the array as the highest.
Check if the function still returns the correct highest score even when multiple elements have the same maximum value.
 */
// let score = [85, 90, 78, 88, 76, 95, 89];
// function highestScore(score){
// return score.reduce((highest, current) => {
//   return current > highest ? current : highest;
// })
// }
// console.log(highestScore(score));

/**--------------Q.48
Write a JavaScript function that filters an array of words and returns a new array containing only the words with a length greater than or equal to a specified minimum length. This task will involve using the filter method to implement the logic.

Complete the filterLongWords function that takes two parameters: words (an array of strings) minLength (a number specifying the minimum length of words to be included)
Use the filter method to return a new array containing words that satisfy the condition.
Ensure the function handles cases with no matches, varying minLength values, and empty arrays.
The function should not modify the original array.

Expected Input
words = ["apple", "banana", "kiwi", "grape", "watermelon"];
minLength = 5;
Expected Output
["apple", "banana", "grape", "watermelon"]

 */
// const words = ["apple", "banana", "kiwi", "grape", "watermelon"];
// const minLength = 5;

// // Function to filter words based on length
// function filterLongWords(words, minLength) {
//   return words.filter((word) => word.length >= minLength);
// }

// // Test the function
// const result = filterLongWords(words, minLength);
// console.log(result);

/**--------------Q.49
What will be the output
 */
// function Game(name, platform){
//   this.name = name;
//   this.platform = platform
// }

// const fifa = new Game('FIFA 23', 'PlayStation');
// console.log(fifa);

// console.log(fifa.__proto__ === Game.prototype); // true
// console.log(fifa.__proto__.__proto__ === Object.prototype); // true

/**-------------Q.50
Q. You are working on a web application that involves managing user authentication.
Objective:
Implement the login method on the User prototype.
This method should take two parameters:username and password.
The method should check if the provided username and password match the systemCredentials. If they match, it should log "Login successful!" to the console. Otherwise, it should log "Login failed!".
Lastly, modify the login method by using the bind method to create a reusable function named loginFunction that is bound to the systemCredentials object.
 */
// function User(displayName){
//   this.displayName = displayName
// }

// const systemCredentials = {
//   username: "system",
//   password: "pass123"
// }

// User.prototype.login = function(username, password){
//   if(
//     username === this.username &&
//     password === this.password
//   ){
//     console.log("Login successful!");
//   }else{
//     console.log("Login failed!");
//   }
// }


// const user = new User("John Doe");

// const loginFunction = user.login.bind(systemCredentials);

// loginFunction("system", "pass123");

// loginFunction("wrongUsername", "wrongPassword");

/**---------Q.51
For this question, you need to refactor the Car Class and its methods into the constructor function.

Note:
Make sure to keep the methods that were initially prototypal as prototype methods and retain the methods that were originally part of the class as regular methods within the constructor function.
 */
// function main(){
//   function Car (make, model, year, color, mileage){
//     this.make = make;
//     this.model = model;
//     this.year = year;
//     this.color = color;
//     this.mileage = mileage;
//     this.getMake = function(){
//       return this.make;
//     }

//   Car.prototype.getModel = function() {
//     return this.model;
//   }

//   Car.prototype.getYear = function() {
//     return this.year;
//   }

//   Car.prototype.getColor = function() {
//     return this.color;
//   }

//   Car.prototype.getMileage = function() {
//     return this.mileage;
//   }
// }
//   const myCar = new Car("Toyota", "Camry", 2020, "blue", 5000);
//       console.log(myCar.getMake());
//       console.log(myCar.getModel());
//       console.log(myCar.getYear());
//       console.log(myCar.getColor());
//       console.log(myCar.getMileage());
//     //Do not modify the return statement;
//       return Car;
//     }
//     main();


/**-----------Q.51 
Suppose you are building a personal finance application that helps users track their expenses. You want to ensure that the user's financial information is kept private and secure.


Objective:-

Create a class called ExpenseTracker with the following private properties:
expenses (an array of objects, each representing an expense with properties: name, amount, date)
income (a number representing the user's total income)
The class should have the following private methods:
calculateTotalExpenses() - calculate the total expense using the expenses array and returns the total amount. You may use reduce, for loop, or forEach loop to calculate the total amount of expenses.
The class should have the following public methods:
addExpense(name, amount, date) - adds a new expense to the expenses array in the form of an object.
calculateBalance - Returns the balance left after subtracting all the expenses from the income.This method should internally use #calculateTotalExpenses to compute the total expenses.
The balance is calculated as:
balance = income - totalExpenses;
The class should have a constructor that:
Takes the user's income as a parameter.
Initializes the private property income with the provided value.
Initializes the private property expenses as an empty array.

Expected Input:
const tracker = new ExpenseTracker(5000);
tracker.addExpense("Rent", 1000, "2021-10-01");
tracker.addExpense("Groceries", 500, "2021-10-02");
console.log(tracker.calculateBalance()); 

Expected Output:
3500
 */
// function main() {
//   class ExpenseTracker {
//     #expenses;
//     #income;

//     constructor(income) {
//       this.#income = income;
//       this.#expenses = [];
//     }

//     #calculateTotalExpenses() {
//       return this.#expenses.reduce((total, expense) => {
//         return total + expense.amount;
//       }, 0);
//     }

//     addExpense(name, amount, date) {
//       this.#expenses.push({ name, amount, date });
//     }

//     calculateBalance() {
//       return this.#income - this.#calculateTotalExpenses();
//     }
//   }

//   const tracker = new ExpenseTracker(5000);

//   tracker.addExpense("Rent", 1000, "2021-10-01");
//   tracker.addExpense("Groceries", 500, "2021-10-02");

//   console.log(tracker.calculateBalance());

//   return ExpenseTracker;
// }

// main();


/**------------Q.52
what will be the answer
 */
// class Animal{
//   constructor(){
//     console.log(`Animal Constructor executed`);
//   }
// }

// class Dog extends Animal{
//   constructor(){
//     super();
//     console.log(`Dog Constructor executed`);
//   }
// }
// const myDog = new Dog();

/**-------------Q.53
Suppose you are building a game that involves different types of characters, such as warriors, mages, and archers. Each character has a set of common properties, such as health, strength, and agility, as well as unique properties, such as weapon type, spell type, and arrow type. You want to use constructor functions to create these characters and their properties.

Objective:

1- Create a constructor function called Character that takes has the following properties:
health (number)
strength (number)
agility (number)

2- Create a constructor function for Warrior that inherit Character and has additional property as weaponType(String)

3- Create a constructor function for Mage that inherits Character and have additional property as spellType(String).

4- Create a constructor function for Archer that inherits Character and have additional property as arrowType(String).

5- Create a new constructor function called Hero that inherits from both Warrior and Mage and has its own unique property specialAbility(String).

6- The Hero constructor should take in all the properties of Warrior, Mage, and Character as arguments and set them accordingly.

7- Create a new constructor function called Enemy that inherits from Character and has its own unique property enemyType(String).

Expected Usage:
let warrior1 = new Warrior(100, 50, 30, "sword");
let mage1 = new Mage(80, 20, 50, "fireball");
let archer1 = new Archer(90, 40, 40, "poison");
let hero1 = new Hero(120, 60, 40, "axe", "ice", "double damage");
let enemy1 = new Enemy(200, 80, 20, "goblin");

Note:
The function will be called passing all the parameters required.
The constructor function should be able to use the inherited constructor function to access and set the values passed as the parameters.
 */
// function main() {
//   // Character constructor function
//   function Character(health, strength, agility) {
//     this.health = health;
//     this.strength = strength;
//     this.agility = agility;
//   }

//   // Warrior constructor function
//   function Warrior(health, strength, agility, weaponType) {
//     Character.call(this, health, strength, agility);
//     this.weaponType = weaponType;
//   }

//   Warrior.prototype = Object.create(Character.prototype);
//   Warrior.prototype.constructor = Warrior;

//   // Mage constructor function
//   function Mage(health, strength, agility, spellType) {
//     Character.call(this, health, strength, agility);
//     this.spellType = spellType;
//   }

//   Mage.prototype = Object.create(Character.prototype);
//   Mage.prototype.constructor = Mage;

//   // Archer constructor function
//   function Archer(health, strength, agility, arrowType) {
//     Character.call(this, health, strength, agility);
//     this.arrowType = arrowType;
//   }

//   Archer.prototype = Object.create(Character.prototype);
//   Archer.prototype.constructor = Archer;

//   // Enemy constructor function
//   function Enemy(health, strength, agility, enemyType) {
//     Character.call(this, health, strength, agility);
//     this.enemyType = enemyType;
//   }

//   Enemy.prototype = Object.create(Character.prototype);
//   Enemy.prototype.constructor = Enemy;

//   // Hero constructor function
//   function Hero(health, strength, agility, weaponType, spellType, specialAbility) {
//     Character.call(this, health, strength, agility);
//     this.weaponType = weaponType;
//     this.spellType = spellType;
//     this.specialAbility = specialAbility;
//   }

//   Hero.prototype = Object.create(Warrior.prototype);
//   Hero.prototype.constructor = Hero;

//   // Create objects
//   let warrior1 = new Warrior(100, 50, 30, "sword");
//   let mage1 = new Mage(80, 20, 50, "fireball");
//   let archer1 = new Archer(90, 40, 40, "poison");
//   let hero1 = new Hero(120, 60, 40, "axe", "ice", "double damage");
//   let enemy1 = new Enemy(200, 80, 20, "goblin");

//   console.log(warrior1);
//   console.log(mage1);
//   console.log(archer1);
//   console.log(hero1);
//   console.log(enemy1);

//   return { Character, Hero, Warrior, Mage, Archer, Enemy };
// }


/**------------Q.54
Problem statement
Suppose you have been hired to develop a simple banking application that should include basic user account functionality. The application should allow users to create an account, deposit and withdraw funds, and check their current balance.

Objective:

1- Create a class called Account with the following private properties:
accountNumber (string): A unique identifier for the account.
balance (number): The current balance of the account, initialized to 0.
Include a constructor in the class that accepts the account number as an argument and initializes the accountNumber property with this value and balance to 0.

2- Implement the following functionalities:
Create a getter method called getbalance to allow users to access the current account balance.
Create a setter method called setbalance to allow users to update the balance. This setter should only accept positive values. If a negative value is provided, it should return the message: "Please enter a positive value for the balance".

3- Create a method called deposit() that accepts a number as an argument. The method should add the argument value to the balance property.

4- Create a method called withdraw() that accepts a number as an argument. The method should subtract the argument value from the balance property. If the argument value is greater than the current balance, the method should return the message "Insufficient balance".

Expected Input:
const myAccount = new Account("1234567890");
myAccount.deposit(500);
myAccount.withdraw(200);
console.log(myAccount.getbalance); 

Expected Output:
300

Hints:
A getter is a special method that allows you to access the private properties of a class safely. For example, the getbalance method in this problem retrieves the value of the private balance property.
get propertyName() {
// return the value of the property
}
A setter is used to modify private properties while ensuring certain validations or rules are enforced. For example, the setbalance method ensures that only positive values are assigned to the balance property.
set propertyName(value) {
// perform validation before assigning value
}
To use the getter and setter in your code:
Call the getter like a property: myAccount.getbalance.
Call the setter like a property and assign a value: myAccount.setbalance = 100.
 */
// function main() {
//   class Account {
//     // Private properties
//     #accountNumber;
//     #balance;

//     constructor(accountNumber) {
//       this.#accountNumber = accountNumber;
//       this.#balance = 0;
//     }

//     // Getter
//     get getbalance() {
//       return this.#balance;
//     }

//     // Setter
//     set setbalance(value) {
//       if (value < 0) {
//         return "Please enter a positive value for the balance";
//       }
//       this.#balance = value;
//     }

//     // Deposit method
//     deposit(amount) {
//       this.#balance += amount;
//     }

//     // Withdraw method
//     withdraw(amount) {
//       if (amount > this.#balance) {
//         return "Insufficient balance";
//       }

//       this.#balance -= amount;
//     }
//   }

//   const myAccount = new Account("1234567890");

//   myAccount.deposit(500);
//   myAccount.withdraw(200);

//   console.log(myAccount.getbalance); // 300

//   // Do not modify the return statement
//   return Account;
// }

// main();

/**--------------Q.55

 */

// async function getUsers(id) {
//   try {
//       const response = await fetch(
//           `https://jsonplaceholder.typicode.com/users/${id}`
//       );
//       const data = await response.json();

//       console.log(data);
//   } catch (error) {
//       console.log("Error:", error);
//   }
// }
// getUsers(1);
