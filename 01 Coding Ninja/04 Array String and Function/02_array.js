/**------ Array in JS --------*/
// let marks = [22, 25, 30, 12];
// let studentsMarks = new Array(55, 67, 35, 61);
// let studentDetails = ["shubham", 11, 1995]

// console.log(marks); // [ 22, 25, 30, 12 ]

// console.log(marks[1]); // 25

// console.log(studentsMarks); //[ 55, 67, 35, 61 ]

// console.log(studentDetails); //[ 'shubham', 11, 1995 ]

// console.log(studentDetails.length); //3

/**------ Methods in array --------*/
// const cities = [
//   'Mumbai',
//   'Delhi',
//   'Pune',
//   'Jaipur',
//   'Kolkata'
// ]

// console.log(cities.length); // 5 

// cities[1] = 'Meerut';
// console.log(cities); // [ 'Mumbai', 'Meerut', 'Pune', 'Jaipur', 'Kolkata' ]

// Add an element --------------------
// cities.push('Meerut') 
// console.log(cities);

// cities.unshift('Meerut');
// console.log(cities);

// cities.splice(2, 0, 'Meerut');
// console.log(cities);

// Remove an element -------------------
// cities.pop();
// console.log(cities);

// cities.shift();
// console.log(cities);

// console.log(cities.slice(2));


// Check the element is present or not --------------------
// const citiesIndex1 = cities.indexOf('Patna');
// console.log(citiesIndex1);

// const citiesIndex2 = cities.indexOf('Pune');
// console.log(citiesIndex2);

// const citiesIncludes1 = cities.includes('Patna');
// console.log(citiesIncludes1);

// const citiesIncludes2 = cities.includes('Pune');
// console.log(citiesIncludes2);

// concat method --------------------------
// let num1 = [1, 2, 3];
// let num2 = [4, 5, 6];

// console.log(num1.concat(num2));
// console.log(num1);
// console.log(num2);


/**------ Loops over an array -----------*/
// let studentNames = [
//   "Rohan",
//   "Shubham",
//   "Priya",
//   "Raunak",
//   "Sumit"
// ]
// for(let i = 0; i < studentNames.length; i++){
//   console.log(`Roll No ${i + 1}: ${studentNames[i]}`);
// }

/**------ for in loop --------*/
// let studentNames = [
//   "Rohan",
//   "Shubham",
//   "Priya",
//   "Raunak",
//   "Sumit"
// ]
// for(let i in studentNames){
//   console.log(`Roll No ${Number(i) + 1}: ${studentNames[i]}`);
// }

/**------ for of loop --------*/
// let studentNames = [
//   "Rohan",
//   "Shubham",
//   "Priya",
//   "Raunak",
//   "Sumit"
// ]
// for(let student of studentNames){
//   console.log(student);
// }

/**------- Rest Vs Spread Operator ----------*/
// const aprilBatch = ['Tina', 'Madhur'];
// const mayBatch = ['Ritik', 'Deepak', 'Shalini'];
// const juneBatch = ['Saba', 'Shivani'];
// const julyBatch = [];
// function addStudents (batch, student){
//   batch.push(student);
//   console.log(batch);
// }

// addStudents(aprilBatch, 'Ritu');
// addStudents(mayBatch, 'Sunny');

/**--- Rest ----*/
// function sum(...numbers){
// return numbers.reduce((a, b) => a + b, 0)
// }
// console.log(sum(2, 4, 6, 8));

/**--- Spread operator -----*/
// let num1 = [1, 2, 3];
// let num2 = [4, 5, 6];
// let newList = [...num1, ...num2];
// console.log(newList);

// let num1 = [1, 2, 3];
// let num2 = [...num1, 4, 5, 6];
// console.log(num2);

/**----------- Break Vs Continue ---------------*/
// let input = [11, 32, 12, 45, 65, 94, 7, 78, 10, 100, 131, 67, 81, 92, 53];
// function takeFiveEvenNum (num) {
//   let evenNum = [];
//   for(let i = 0; i < num.length; i++){
//     if(num[i] % 2 !== 0 ){
//      continue
//     }

//     if(evenNum.length === 5){
//       break;
//     }
//     evenNum.push(num[i]);
//   }
//   return evenNum;
// }
// console.log(takeFiveEvenNum(input));


/**---------- Traversing a String ------------*/
// let str = "JavaScript is an amazing language";

// let countOfA = 0;
// for(let i = 0; i < str.length; i++){
//   if(str.charAt(i) === 'a'){
//     countOfA++;
//   }
// }
// console.log(countOfA);


// Q. calculate Occurrences of character....................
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

// Q. calculate number of words present in the string.......................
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

/**-------- Method in String ---------*/
let str = 'JavaScript is a Dynamically typed language'

// includes() = its used to check that element is present or not inside the given string and its returns true or false -----------------
// console.log(str.includes('JavaScript')); // true
// console.log(str.includes('Python')); // false

// replace() = its is used to replace the characte of given string like a to b replace with b to a. ---------------
// console.log(str.replace('JavaScript', 'Python')); // Python is a Dynamically typed language 

// replaceAll() -----------------
// let str2 = 'JavaScript is a Dynamically typed language it is used to create some dynamic web pages'
// console.log(str2.replaceAll('is', 'was'));

// trim() = trim() method is ued to trim empty spaces of given string. ---------------
// let str3 = '   JavaScript is a Dynamically typed language    '
// console.log(str3);
// console.log(str3.trim());

// split() -------------------
// let str4 = 'JavaScript is a Dynamically typed language'
// let words = str4.split(' ');
// console.log(words);

// subString() ----------------
// let str5 = 'JavaScript';
// console.log(str5.substring(2));
// console.log(str5.substring(1, 5));
// console.log(str5.substring(-1, 2));

// slice() ---------------
// let str6 = 'JavaScript';
// console.log(str6.slice(3)); // aScript
// console.log(str6.slice(-3)); // ipt
// console.log(str6.slice(-3, -1));