//Array
const hobbies = ["Drawing", "Watching TV", "Playing Games", "Coding", "Making Music"];

console.log(hobbies);

//Testing for datatype
console.log(Array.isArray(hobbies));

//Adding another element to array
hobbies.push("Sleeping", "Playing Football");
console.log(hobbies);



//Removing an element from an array using its index
hobbies.pop([6]);
console.log(hobbies);

//change array element index
[hobbies[0], hobbies[1], hobbies[2], hobbies[3], hobbies[4], hobbies[5]] = [hobbies[1], hobbies[3], hobbies[5], hobbies[4], hobbies[0], hobbies[2]];

console.log(hobbies);

//for loop
for (let i = 1; i <= 10; i++){
    console.log(i);
}

//for loop to generate 7x table
for (let i = 1; i <= 12; i++){
    console.log(`7 x ${i} = ${7 * i}`);
}

//for...of loop for hobbies array
for (const hobby of hobbies){
    console.log('I enjoy ' + hobby);
}


//countdown loop

let countdown = 5;

while (countdown > 0){
    console.log(countdown);
    countdown --

    if (countdown === 0){
    console.log("Go!");
    }
}

//Sum of numbers in an array

const numberArray = [10, 15, 38, 45, 40]

let sum = 0;

for(const num of numberArray){
    console.log(num);
    sum = sum + num;
}

console.log(sum);



