//selecting elements
const heading = document.querySelector("h1");
const paragraph = document.querySelector("p");
const unorderedList = document.querySelector("ul");
const image = document.querySelector("img");


//Changing heading text and color

heading.textContent = "!! DOM Manipulation !!";
heading.classList.add("highlight");

paragraph.textContent = "Use of JavaScript to manipulate elements in html";

//turn class on and off
heading.classList.toggle("highlight");

//remove class
heading.classList.remove("highlight");

//attribute change

//add item to empty list
const item_1 = document.createElement("li");
item_1.textContent = "Editing h1 element";

unorderedList.append(item_1);


const item_2 = document.createElement("li");
item_2.textContent = "Colour change";

unorderedList.append(item_2);


//button configuration
const button = document.querySelector("button");

function colourChange(){
          return button.click(heading.classList.add("highlight"), 
          paragraph.style.color = "red", 
          image.src = "./image/pic2.jpg");
}