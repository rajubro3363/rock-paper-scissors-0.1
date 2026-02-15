let userScore = 0;
let computerScore = 0;

function playGame(userChoice) {

    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    let resultText = "";

    if (userChoice === computerChoice) {
        resultText = "It's a Draw! 🤝";
    } 
    else if (
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice === 'paper')
    ) {
        resultText = "You Win! 🎉";
        userScore++;
        document.getElementById("resultText").style.color = "white";
        document.getElementById("resultText").style.backgroundColor = "red";
        document.getElementById("winSound").play();
    } 
    else {
        resultText = "Computer Wins! 🤖";
        computerScore++;
        document.getElementById("loseSound").play();
    }

    document.getElementById("userScore").innerText = userScore;
    document.getElementById("computerScore").innerText = computerScore;

    document.getElementById("result").innerHTML =
        "You chose: " + userChoice +
        "<br>Computer chose: " + computerChoice +
        "<br><br>" + resultText;
}

function resetGame() {
    userScore = 0;
    computerScore = 0;

    document.getElementById("userScore").innerText = 0;
    document.getElementById("computerScore").innerText = 0;

    document.getElementById("result").innerText = "Game Restarted! Choose again 🎮";
}
let currentColor = `rgb(255,0,150)`;

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let hue = 0; // smooth rainbow color

document.addEventListener("mousemove", function(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animate() {

    hue += 0.5;   // slow color change (0.5 speed)
    
    document.body.style.background = `
        radial-gradient(circle at ${mouseX}px ${mouseY}px,
        hsla(${hue}, 100%, 60%, 0.4),
        transparent 400px),
        linear-gradient(to right, #38bdf8, #ec4899)
    `;

    requestAnimationFrame(animate);
}

animate();
