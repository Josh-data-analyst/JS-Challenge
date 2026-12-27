//arithmetic example

let a = 100;
let b = 200;
let c = 50;

let d = (a * b)/c;

console.log(d);


//comparison example

if (a >= d){
    console.log('a is greater than d');
} else {
    console.log('a is less than d');
}

if (a <= d){
    console.log('a is greater than d');
} else {
    console.log('a is less than d');
}

if (a === d){
    console.log('a is equal to d');
} else {
    console.log('a is not equal to d');
}

if (a !== d){
    console.log('a is not equal to d');
} else {
    console.log('a is equal to d');
}

// Vote Age Checker
const name = (prompt("What's your name?"));

const age = Number(prompt('How old are you?:'));

if (age >= 18){
    console.log(`${name}, You're eligible to vote`);

} else {
    console.log(`Wait till you're 18 or older, ${name}`);
}

//Grade Checker

let score = Number(prompt('Enter Score:'));

if (score >= 70 && score <= 100){
    console.log("Scholar!, you passed well!, That's A!");
    
} else if (score >= 60 && score <= 69){
    console.log("Nice, Grade B");

} else if (score >= 50 && score <= 59){
    console.log('A good score, Grade C');

} else if (score >= 40 && score <= 49){
    console.log('Grade D');
} else if (score >= 0 && score <= 48) {
    console.log('Are you a student?!');
} else {
    console.log('Invalid Score');
}


//Login Checker
let user = prompt('Enter Username:');
let password = Number(prompt('Enter password:'));


if (user === 'Joshua' && password === 12345678){
    console.log('User logged in successfully');
} else if (user !== 'Joshua' && password === 12345678){
    console.log('Invalid login details');
} else {
    console.log('Create an account')
}

//What is today?
let day = prompt("what's today?");

if(day === 'sunday'){
    console.log('Today is sunday');
} else {
    console.log('Today is saturday');
}