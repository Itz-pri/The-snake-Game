
const board = document.querySelector(".board");
const startButton = document.querySelector(".btn-start")
const restartButton = document.querySelector(".btn-restart")
const modal = document.querySelector(".modal")
const start = document.querySelector(".start")
const restart = document.querySelector(".restart")

const highScoreElement = document.getElementById('highScore')
const ScoreElement = document.getElementById("Score")
const TimeElement = document.getElementById("time")

const blockHeight = 30;
const blockWidth = 30;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

const blocks = [];
let snake = [
   {
      x: 1, y: 3
   }, {
      x: 1, y: 4
   }, {
      x: 1, y: 5
   }]

let direction = "down"
let intervalId = null;
let timeIntervalId = null;

let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };

let highScore = localStorage.getItem("highScore") || 0;
let score = 0;
let time = `00:00`

highScoreElement.innerText = highScore;

for (let row = 0; row < rows; row++) {
   for (let col = 0; col < cols; col++) {
      const block = document.createElement("div");
      block.classList.add("block");
      board.appendChild(block);
      blocks[`${row},${col}`] = block
   }
}

function render() {

   let head = null

   blocks[`${food.x},${food.y}`].classList.add("food");

   if (direction === "left") {
      head = { x: snake[0].x, y: snake[0].y - 1 }
   } else if (direction === "right") {
      head = { x: snake[0].x, y: snake[0].y + 1 }
   } else if (direction === "up") {
      head = { x: snake[0].x - 1, y: snake[0].y }
   } else if (direction === "down") {
      head = { x: snake[0].x + 1, y: snake[0].y }
   }

   if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
      // alert("GAME OVER")
      clearInterval(intervalId)
      modal.style.display = "flex";
      start.style.display = "none";
      restart.style.display = "flex";
      return;
   }

   if (head.x == food.x && head.y == food.y) {
      snake.unshift(head)
      blocks[`${food.x},${food.y}`].classList.remove("food");
      food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
      blocks[`${food.x},${food.y}`].classList.add("food");
      score += 10;
      ScoreElement.innerText = score;
      if (score > highScore) {
         highScore = score
         localStorage.setItem("highScore", highScore.toString())
      }
   }

   snake.forEach(segment => {
      blocks[`${segment.x},${segment.y}`].classList.remove('fill')
   })

   snake.unshift(head)
   snake.pop()

   snake.forEach(segment => {
      blocks[`${segment.x},${segment.y}`].classList.add("fill")
   });
}

startButton.addEventListener("click", () => {
   modal.style.display = "none";
   intervalId = setInterval(() => { render() }, 200)
   timeIntervalId = setInterval(() => {
      let [min, sec] = time.split(":").map(Number)
      if (sec == 59) {
         min += 1
         sec = 0
      } else {
         sec += 1;
      }

      const minStr = String(min).padStart(2, "0");
      const secStr = String(sec).padStart(2, "0");

      time = `${minStr}:${secStr}`;
      TimeElement.innerText = time;

   }, 1000);
});

restartButton.addEventListener("click", restartGame)

function restartGame() {

   ScoreElement.innerText = 0;
   blocks[`${food.x},${food.y}`].classList.remove("food")
   snake.forEach(segment => {
      blocks[`${segment.x},${segment.y}`].classList.remove('fill')
   })

   score = 0;
   time = `00:00`
   highScoreElement.innerText = highScore;

   direction = "right"
   modal.style.display = "none";
   snake = [
      {
         x: 1, y: 3
      }, {
         x: 1, y: 4
      }, {
         x: 1, y: 5
      }]
   food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
   intervalId = setInterval(() => { render() }, 200)
};





addEventListener("keydown", (event) => {
   if (event.key === "ArrowUp") {
      if (direction !== "down") {
         direction = "up";
      }
   } else if (event.key == "ArrowDown") {
      if (direction !== "up") {
         direction = "down"
      }
   } else if (event.key == "ArrowLeft") {
      if (direction !== "right") {
         direction = "left"
      }
   } else if (event.key == "ArrowRight") {
      if (direction !== "left") {
         direction = "right"
      }
   }
})