const result = document.querySelector('.result');
const humanScore = document.querySelector('#human-score');
const machineScore = document.querySelector('#machine-score');

let humanScoreValue = 0;
let machineScoreValue = 0;

const playHuman = (humanChoice) => {

    playTheGame(humanChoice, playMachine());
}

const choicesInPortuguese = {
    rock: 'pedra',
    paper: 'papel',
    scissors: 'tesoura'
}

const playMachine = () => {
    const choices = ['rock', 'paper', 'scissors'];
    const randomNumber = Math.floor(Math.random() * 3);
    const machineChoice = choices[randomNumber];
    const machineChoiceInPortuguese = choicesInPortuguese[machineChoice];

    document.querySelector('#machine-choice').textContent = machineChoiceInPortuguese;

    return machineChoice;
}

const playTheGame = (human, machine) => {

    console.log('Humano ' + human + ' Maquina ' + machine);

    if (human === machine) {
        result.innerHTML = "deu empate!";
    } else if (
        (human === 'paper' && machine === 'rock') ||
        (human === 'rock' && machine === 'scissors') ||
        (human === 'scissors' && machine === 'paper')
    ) {
        humanScoreValue++;
        humanScore.innerHTML = humanScoreValue;
        result.innerHTML = "Você ganhou!";
    } else {
        machineScoreValue++;
        machineScore.innerHTML = machineScoreValue;
        result.innerHTML = "Você perdeu!";
    }
}

