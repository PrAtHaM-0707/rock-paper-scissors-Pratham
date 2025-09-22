const playerScoreSpan = document.getElementById('player-score');
const computerScoreSpan = document.getElementById('computer-score');
const resultsDiv = document.getElementById('results');
const rockBtn = document.getElementById('rock');
const paperBtn = document.getElementById('paper');
const scissorsBtn = document.getElementById('scissors');

let playerScore = 0;
let computerScore = 0;
let round = 0;
const maxRounds = 5;

function computerPlay() {
    const choices = ['Rock', 'Paper', 'Scissors'];
    return choices[Math.floor(Math.random() * choices.length)];
}

function playRound(playerSelection) {
    if (round >= maxRounds) return;

    const computerSelection = computerPlay();
    let result = '';
    if (playerSelection === computerSelection) {
        result = `It's a tie! Both chose ${playerSelection}.`;
    } else if (
        (playerSelection === 'Rock' && computerSelection === 'Scissors') ||
        (playerSelection === 'Paper' && computerSelection === 'Rock') ||
        (playerSelection === 'Scissors' && computerSelection === 'Paper')
    ) {
        playerScore++;
        result = `You win! ${playerSelection} beats ${computerSelection}.`;
    } else {
        computerScore++;
        result = `You lose! ${computerSelection} beats ${playerSelection}.`;
    }
    round++;
    playerScoreSpan.textContent = playerScore;
    computerScoreSpan.textContent = computerScore;
    resultsDiv.textContent = `Round ${round}: ${result}`;

    if (round === maxRounds) {
        setTimeout(showFinalResult, 700);
    }
}

function showFinalResult() {
    let finalMsg = '';
    if (playerScore > computerScore) {
        finalMsg = `Game Over! You win ${playerScore} to ${computerScore}.`;
    } else if (playerScore < computerScore) {
        finalMsg = `Game Over! Computer wins ${computerScore} to ${playerScore}.`;
    } else {
        finalMsg = `Game Over! It's a tie: ${playerScore} to ${computerScore}.`;
    }
    resultsDiv.innerHTML = `${finalMsg} <br><button id="reset-btn">Play Again</button>`;
    document.getElementById('reset-btn').onclick = resetGame;
    rockBtn.disabled = true;
    paperBtn.disabled = true;
    scissorsBtn.disabled = true;
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    round = 0;
    playerScoreSpan.textContent = playerScore;
    computerScoreSpan.textContent = computerScore;
    resultsDiv.textContent = "Make your move!";
    rockBtn.disabled = false;
    paperBtn.disabled = false;
    scissorsBtn.disabled = false;
}

rockBtn.onclick = () => playRound('Rock');
paperBtn.onclick = () => playRound('Paper');
scissorsBtn.onclick = () => playRound('Scissors');