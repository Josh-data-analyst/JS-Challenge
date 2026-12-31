const addButton = document.getElementById("add");
const subtractButton = document.getElementById("subtract");
const resetButton = document.getElementById("reset");
const displayCount = document.getElementById("display-count");


//counter display code
let count = 0;

function add(){
    count++;
    displayCount.textContent = count;
}

function subtract(){
    count--;
    displayCount.textContent = count;
}

function reset(){
    count = 0;
    displayCount.textContent = count;
}

addButton.addEventListener("click", add);
subtractButton.addEventListener("click", subtract);
resetButton.addEventListener("click", reset)

//name input
const nameInput = document.getElementById("name-input");
const preview = document.getElementById("live-preview");

nameInput.addEventListener("input", function () {
  const currentName = nameInput.value;
  preview.textContent = `Hello, ${currentName}!`;
});


//signup form authentication
const form = document.getElementById("sign-up");
const name_input = document.getElementById("name-input");
const email_input = document.getElementById("email-input");
const response = document.getElementById("response");

function handleSignUp(event){
    event.preventDefault();

      const name_value = name_input.value.trim();
  const email_value = email_input.value.trim();

  response.classList.remove("success", "error");

  if (name_value === "" || !email_value.includes("@")) {
     response.textContent = "Please enter your name and a valid email address having '@'.";
    response.classList.add("error");
    response.style.color = "red";
    
  } else {
   response.textContent = `Signup successful!, ${name_value}.`;
    response.classList.add("success");

    form.reset();
  }
}

form.addEventListener("submit", handleSignUp);
