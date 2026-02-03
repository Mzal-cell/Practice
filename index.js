// console.log("Hello, welcome to JavaScript concepts!");
// console.log("This is a practice file for JavaScript.");

// window.alert("Attention!");
// window.confirm("Javascript loading... Do you want to proceed?");

document.getElementById("myH1").textContent = "Hello, welcome to JavaScript concepts!";
document.getElementById(`myP`).textContent = "This is a practice file for JavaScript.";

// Variable = a container that stores a value
// Behaves as if it were the value it contains

// 1. Declaration   let x;
// 2. Assignment    x = 100;

// let age = 25;
// let price = 19.99;
// let gpa = 3.5;

// console.log(`you are ${age} years old.`);
// console.log(`The price is ${price} dollars`);
// console.log(`your gpa is ${gpa}`);

// strings

// let firstName = "John";
// let favoriteFood = "Pizza";
// let email = 'john.doe@example.com'

// console.log(`typeof firstName: ${typeof firstName}`);
// console.log(`Your name is ${firstName}`);
// console.log(`You like ${favoriteFood}`);
// console.log(`Your email is ${email}`);

// Boolean = true or false
// let isStudent = true;
// let isEmployed = false;

// console.log(`Are you a student? ${isStudent}`);
// console.log(`Are you employed? ${isEmployed}`); 

let fullName = "Mzalendo Coder";
let age = 29;
let isMarried = false;

document.getElementById('p1').textContent = `Your name is ${fullName}`;
document.getElementById('p2').textContent = `You are ${age} years old`;
document.getElementById('p3').textContent = `Married: ${isMarried}`;