function chooseSubject(subject) {
  document.getElementById("message").textContent =
    `🌟 ${subject} mission selected! More adventures are coming soon.`;
  document.getElementById("game-section").innerHTML = `
    <div class="game-card coming-card">
      <div class="card-icon">🪐</div>
      <h2>${subject} Space Mission</h2>
      <p>Our ${subject} spaceship is being prepared. Check back soon, explorer!</p>
    </div>`;
}

function showMathGames() {
  document.getElementById("game-section").innerHTML = `
    <div class="game-card">
      <p class="mission-tag">SELECT YOUR MISSION</p>
      <h2>🌌 Maths Galaxy</h2>
      <p>Choose a space game and collect your star points!</p>
      <div class="subjects game-menu">
        <button onclick="startGame('addition')">🍎 Fruit Planet<br><small>Addition</small></button>
        <button onclick="startGame('subtractionn')">🛸 Asteroid Catcher pro<br><small>Subtraction</small></button>
        <button onclick="startGame('counting')">⭐ Star Counter<br><small>Counting</small></button>
        <button onclick="startGame('shapes')">🪐 Shape Explorer<br><small>Shapes</small></button>
      </div>
    </div>`;
  document.getElementById("message").textContent =
    "Mission control is ready. Choose your maths adventure!";
}

let currentQuestionIndex = 0;

const additionQuestions = [
  { first: 3, second: 2, title: "Fruit Planet", item: "🍎", name: "apples", scene: "fruit" },
  { first: 2, second: 3, title: "Balloon Nebula", item: "🎈", name: "balloons", scene: "balloon" },
  { first: 3, second: 2, title: "Space Train", item: "🚃", name: "coaches", scene: "train" },
  { first: 4, second: 2, title: "Butterfly Planet", item: "🦋", name: "butterflies", scene: "butterfly" },
  { first: 3, second: 4, title: "Underwater Moon", item: "🐠", name: "fish", scene: "ocean" }
];

function startGame(game) {
  if (game === "addition") {
    currentQuestionIndex = 0;
    showAdditionQuestion();
    return;
  }

  const labels = {
    subtraction: "Asteroid Catcher",
    counting: "Star Counter",
    shapes: "Shape Explorer"
  };
  document.getElementById("game-section").innerHTML = `
    <div class="game-card coming-card">
      <div class="card-icon">🚀</div>
      <h2>${labels[game]}</h2>
      <p>This mission is coming soon, space explorer!</p>
      <button onclick="showMathGames()">← Back to Maths Galaxy</button>
    </div>`;
}

function showAdditionQuestion() {
  const q = additionQuestions[currentQuestionIndex];
  document.body.dataset.scene = q.scene;

  const correctAnswer = q.first + q.second;
  const options = [correctAnswer - 1, correctAnswer, correctAnswer + 1]
    .sort(() => Math.random() - 0.5);

  document.getElementById("game-section").innerHTML = `
    <div class="game-card">
      <p class="mission-tag">ADDITION MISSION • ${currentQuestionIndex + 1} OF ${additionQuestions.length}</p>
      <h2>${q.title}</h2>
      <p>Count the objects in both groups. How many are there altogether?</p>

      <div class="adventure-scene ${q.scene}">
        <div class="object-group">
          <div class="group-label">GROUP 1</div>
          <div class="objects">${q.item.repeat(q.first)}</div>
        </div>
        <div class="plus">+</div>
        <div class="object-group">
          <div class="group-label">GROUP 2</div>
          <div class="objects">${q.item.repeat(q.second)}</div>
        </div>
      </div>

      <h2 class="equation">${q.first} + ${q.second} = ?</h2>
      <p>How many ${q.name} are there altogether?</p>
      <div class="answer-options">
        ${options.map(option => `<button class="answer-btn" onclick="checkAnswer(${option})">${option}</button>`).join("")}
      </div>
      <p id="feedback" class="feedback">Tap the correct answer, explorer!</p>
      <div id="next-area"></div>
      <button class="back-btn" onclick="showMathGames()">← Back to missions</button>
    </div>`;
}

function checkAnswer(answer) {
  const q = additionQuestions[currentQuestionIndex];
  const correctAnswer = q.first + q.second;
  const feedback = document.getElementById("feedback");
  const nextArea = document.getElementById("next-area");

  if (answer === correctAnswer) {
    feedback.textContent = "🎉 Mission accomplished! That's correct. Great work!";
    feedback.className = "feedback correct";
    nextArea.innerHTML = `<button class="next-btn" onclick="nextQuestion()">Next mission ➜</button>`;
  } else {
    feedback.textContent = "Not quite, space explorer! Give it another try. 💫";
    feedback.className = "feedback incorrect";
    nextArea.innerHTML = `<button class="retry-btn" onclick="showAdditionQuestion()">Try again ↻</button>`;
  }
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < additionQuestions.length) {
    showAdditionQuestion();
  } else {
    document.body.dataset.scene = "celebration";
    document.getElementById("game-section").innerHTML = `
      <div class="game-card celebration-card">
        <div class="trophy">🏆</div>
        <p class="mission-tag">MISSION COMPLETE</p>
        <h1>You're a Maths Superstar!</h1>
        <p>You completed every addition mission in the galaxy!</p>
        <div class="star-reward">⭐ ⭐ ⭐</div>
        <button class="next-btn" onclick="restartGame()">Play again 🚀</button>
        <button class="back-btn" onclick="showMathGames()">Choose another mission</button>
      </div>`;
  }
}

function restartGame() {
  currentQuestionIndex = 0;
  showAdditionQuestion();
}
