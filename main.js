/* this is a hello world! comment */
console.log ('hello world!');
/* arithmetic equation practice */
//let a = 5;
//let b = 2;

 //console.log ('a = ', a , '& b = ', b);
/*console.log ('a + b =' , a + b );
console.log ('a - b =' , a - b );
console.log ('a * b =' , a * b );
console.log ('a / b =' , a / b );
console.log ('a ** b = ', a ** b ); */

//unary Operator 
/* a--;
console.log ('a = ', a); */

// Assignment oprator 

//a += 4
//console.log ('a = ', a);

// comparison operator 

//console.log ('5 !== 2' , a !== b);
//console.log ('5 > 3', a > b);

// logical operator

//&&  logical and 
/*let cond1 = a > b;
let cond2 = a === 5;
console.log ('cond1 && cond2', cond1 && cond2 ); */

//|| logical or
/*let cond1 = a > b;
let cond2 = a === 5;
console.log ('cond1 || cond2', cond1 || cond2 ); */

// ! logical not
//console.log('!(5>2) =' , !(a > b));

// conditional statements 

/*let age = 18;

if(age >= 18) {
 console.log ('you can vote');
}

if(age < 18) {
 console.log ('you CANNOT vote');
}*/

/*let mode = 'light';
let colour;

if (mode === 'dark') {
 colour = 'black';
} 
else {
 colour = 'white';
}

console.log(colour);*/

// odd or even 

/* let num = 14;

if (num % 2 === 0) {
 console.log(num, 'is even');
} 
else {
 console.log(num, 'is odd')
} */

// conditional statements 

/* let mode = 'dark';
let colour;

if (mode === 'dark') {
 colour = 'black' 
}
else if (mode === 'blue') {
 colour = 'blue'
}
else if (mode === 'pink') {
 colour = 'pink'
}
else {
 colour = 'white'
}
console.log (colour); */

// ternary operators 

/* let age = 22;

let result = age >= 18 ? 'adult' : 'not adult' 
console.log(result); */

/*MDN Docs // search Google Chrome */

 // pratice qu.1

/* let num = prompt('enter a number:');
if (num % 5 === 0) {
 console.log(num, 'is a multiple of 5');
} else {
 console.log(num, 'is NOT a multiple of 5');
} */
 
 // practice qu.2
 
/* let score = 59; // prompt ('enter your score(0-100):' );
let grade;

if (score >= 90 && score <= 100) {
 grade = 'A';
} else if (score >= 70 && score <= 89) {
 grade = 'B';
} else if (score >= 60 && score <= 69) {
 grade = 'C';
} else if (score >= 50 && score <= 59) {
 grade = 'D';
} else if (score >= 00 && score <= 49) {
grade = 'E'
}
console.log('according to your scores, your grade was :', grade ); */

// chapter 3

//  for loop 

/* let sum = 0
for (let i = 1; i <= 14; i++ ) {
 sum = sum + i; }
 console.log('sum = ' ,sum)
 console.log ("loop has ended"); */
 
/* for (let i = 1 ; i<= 14; i++) {
  console.log("i = ", i);
 } */
 
// while loop

/* let i = 1
while (i <= 5) {
 console.log('i=', i); 
 i++;
} */
 
 //  do- while loop
 
/* let i = 1;
 do {
  console.log("i =", i); 
  i++;
 }
while (i <= 5); */


// for-of loop

/* let str = "adityakumbhare";

let size = 0;
for (let i of str) { // iterator -> characters 
console.log ("i =",i); size++
}
console.log("size", size); */


// for-in loop

/* let student = {
 name : "aditya",
 age  : 22,
 cgpa : 10,
 isPass : true,
};

for (let i in student) {
 console.log( 'i=',i, 'value=', student [i] );

} */

// practice qu 1.

// Qs1. print all even number from 0 to 100.

/*for (let num =0; num <= 100; num++) {
 // if (num%2 === 0) // (even num code) 
if (num%2 !== 0) // (odd num code)
 console.log('num =', num);
} */


// Qs.2 create a game where you start with any random game number. Ask the user to keep guessing the game number until the user enters correct value.

/* let gameNum = 25; // keep in mind
let userNum = prompt ('Guess the game number : ');

while (userNum != gameNum) {
 userNum = prompt ('You Entered Wrong Number. Guess Again :');
}
 
console.log('congratulations, You Entered The Right Number'); */

// Strings in js 

/* let str = "aditya";
let str2 ="Kumbhare";

console.log(str[0]); */


// Template literals 

/* let obj = {
  item : 'pen',
  price : 10,
}
let output = `the cost of ${obj.item} is ${obj.price} rupees`; 
// let output = `this is a template literal ${1 + 1578 + 1}`;

console.log(output); */

// q2. 
/* console.log('aditya\nkumbhare'); */ // \t tab space, \n next line.


// string method in js 

/* let str = 'aditya Kumbhare';
str = str.toUpperCase(); 
// str = str.toLowerCase(); // str.trim()
console.log(str); */

//  str.slice(start,end?);

/* let str = '01234567';
 console.log(str.slice(1, 5)); */
 
// str1.concat(str2)

/* let str1 = 'aditya';
let str2 = 'Kumbhare';

 let res = str2.concat(str1);
 console.log(res); */
 
//  str.replace(searchVal, newVal);

/* let str = 'aditya' ;
 console.log(str.replace('tya','i')); */
 
 // (str.replaceAll)
 
 // str.charAt(idx) // immutable != change
 
/*  let str = 'Ilovejs';
 console.log(str.charAt(3)); */
 
 
 // practice qs
 // qs.1
 
/* let fullName = prompt('what is your name');
 
 let username ='@'+ fullName+fullName.length;
 console.log(username); */
 
 