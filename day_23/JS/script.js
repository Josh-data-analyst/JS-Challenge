//function to greet name
function greet(name = ""){
    return `Hello, Good morning, ${name}`;
}

console.log(greet("Joshua"));
console.log(greet("Sarah"));

//function to add two numbers
function add(a = 0,b = 0){
    c = a + b;
    return c;
}

console.log(add(120, 240));


//function to calculate discount
function discount(price, percentage){
    return price - (price * (percentage/100));
}

console.log(discount(200000,30));

//function to check age
function isAdult(age = 0){
    if (age >= 18){
        return true;
    } else {
        return false;
    }
}

console.log(isAdult(30));


//rewriting one of the functions into arrow function
const addArrow = (a = 0,b = 0) => c = a + b;

console.log(addArrow(120,240));



//calling a function without an argument
function greeting(name="friend"){
}

console.log(greeting(name));