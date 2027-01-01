//Quiz score handler
const answer = ["shagari", "1963", "babaginda_gen", "1960", "lugard", "lagos", "1909", "stella", 
"1967-1970", "akinkunmi"];

const point = 10;
const correct = "rgb(76, 255, 76)";
const wrong = "#ff5959";
const totalScore = Array(answer.length).fill(0);
const questionAnswered = new Set();


//function to display final score
function displayScore(){
    const total = totalScore.reduce((sum, n) => sum + n, 0);
    document.getElementById("score").textContent = `${total} / ${answer.length * point}`;
    document.getElementById("score-response").textContent = questionAnswered.size === answer.length
    ? "Quiz Completed!"
    : `${questionAnswered.size} of ${answer.length} answered`;
    document.getElementById("score").style.textAlign = "center";
    document.getElementById("score-response").style.textAlign = "center";

}

answer.forEach((ans, i) =>{
    const section = document.querySelector(`.section_${i + 1}`);
    const radio = section.querySelectorAll('input[type="radio"]');
    const response = section.querySelector('p[id="response"]');
    const [submit, reset] = section.querySelectorAll("button");

    radio.forEach(rad => {
        rad.name = `question ${i + 1}`;
        const text = rad.nextSibling;
        const label = document.createElement("label");
        rad.before(label);
        label.append(rad, text);
    });

    //handling submission of answers

    submit.onclick = event => {
        event.preventDefault();
        const selected = section.querySelector("input:checked");

        if(!selected){
            response.textContent = "Select an option";
            response.className = "response2";
            return;
        }

        const isCorrect = selected.id === ans;
        selected.parentElement.style.background = isCorrect? correct : wrong;
        selected.parentElement.style.padding = "4px"
        response.textContent = isCorrect? "The answer is correct!" : "Incorrect answer!";
        response.className = isCorrect? "response1" : "response2";

        totalScore[i] = isCorrect? point : 0;
        questionAnswered.add(i);
        submit.disabled = true;
        radio.forEach(rad => (rad.disabled = true));
        displayScore();
    };
});

//resetting the entire quiz
    function resetQuiz(event){
        event.preventDefault();
        
    answer.forEach((_, i) => {
        const section = document.querySelector(`.section_${i + 1}`);

        section.querySelectorAll("input").forEach(rad => {
            rad.checked = false;
            rad.disabled = false;
            rad.parentElement.style.backgroundColor = "";
        });

        section.querySelectorAll("p").forEach(p => {
            if (p.id === "response"){
                p.textContent = "";
            p.className = "";
            }
        });
        section.querySelector("button").disabled = false;
    });
   
     totalScore.fill(0);
        questionAnswered.clear();
        displayScore();
    };

    document.querySelectorAll("#reset").forEach(button => (button.onclick = resetQuiz));

displayScore();