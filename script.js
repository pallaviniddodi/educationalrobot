// Space Learning Adventure
// Four maths missions, ten questions each, with one shared score system.

const GAME_TITLES = {
  addition: "Fruit Planet",
  subtraction: "Asteroid Catcher",
  counting: "Star Counter",
  shapes: "Shape Explorer"
};

const scores = { addition: 0, subtraction: 0, counting: 0, shapes: 0 };
const answeredQuestions = { addition: new Set(), subtraction: new Set(), counting: new Set(), shapes: new Set() };

let currentGame = "";
let currentQuestionIndex = 0;
let currentQuestion = null;
let questionLocked = false;
let shapeMode = "finder";

const additionQuestions = [
  { first: 3, second: 2, title: "Fruit Planet", item: "🍎", name: "apples", scene: "fruit" },
  { first: 2, second: 3, title: "Balloon Nebula", item: "🎈", name: "balloons", scene: "balloon" },
  { first: 3, second: 2, title: "Space Train", item: "🚃", name: "coaches", scene: "train" },
  { first: 4, second: 2, title: "Butterfly Planet", item: "🦋", name: "butterflies", scene: "butterfly" },
  { first: 3, second: 4, title: "Underwater Moon", item: "🐠", name: "fish", scene: "ocean" },
  { first: 5, second: 2, title: "Rocket Garden", item: "🌼", name: "flowers", scene: "garden" },
  { first: 4, second: 4, title: "Candy Comet", item: "🍬", name: "candies", scene: "candy" },
  { first: 6, second: 2, title: "Little Moon", item: "🌙", name: "moons", scene: "moon" },
  { first: 5, second: 3, title: "Dino Planet", item: "🦕", name: "dinosaurs", scene: "dino" },
  { first: 6, second: 3, title: "Rainbow Station", item: "🌈", name: "rainbows", scene: "rainbow" }
];

const subtractionQuestions = [
  { start: 7, remove: 3, title: "Asteroid Field", story: "3 asteroids fly away!" },
  { start: 9, remove: 4, title: "Rocket Run", story: "4 asteroids are collected by the rocket!" },
  { start: 6, remove: 2, title: "Moon Mission", story: "2 asteroids drift out of sight!" },
  { start: 10, remove: 5, title: "Space Station", story: "5 asteroids are captured!" },
  { start: 8, remove: 3, title: "Comet Chase", story: "3 asteroids zoom away!" },
  { start: 9, remove: 2, title: "Saturn's Rings", story: "2 asteroids leave the ring!" },
  { start: 7, remove: 4, title: "Meteor Shower", story: "4 meteors fly past!" },
  { start: 10, remove: 3, title: "Galaxy Gate", story: "3 asteroids pass through the gate!" },
  { start: 6, remove: 1, title: "Little Planet", story: "1 asteroid floats away!" },
  { start: 8, remove: 5, title: "Final Orbit", story: "5 asteroids are caught!" }
];

const countingQuestions = [
  { count: 4, object: "⭐", name: "stars", scene: "starfield" },
  { count: 7, object: "🪐", name: "planets", scene: "planet" },
  { count: 5, object: "🚀", name: "rockets", scene: "rocket" },
  { count: 9, object: "🌟", name: "glowing stars", scene: "starfield" },
  { count: 3, object: "👽", name: "aliens", scene: "alien" },
  { count: 10, object: "☄️", name: "comets", scene: "comet" },
  { count: 6, object: "🛰️", name: "satellites", scene: "satellite" },
  { count: 12, object: "⭐", name: "stars", scene: "starfield" },
  { count: 15, object: "🌙", name: "moons", scene: "moon" },
  { count: 20, object: "✨", name: "sparkles", scene: "starfield" }
];

const shapeQuestions = [
  { mode: "finder", target: "Circle", options: ["Triangle", "Circle", "Square"], hint: "A circle is round and has no corners.", scene: "shape-world" },
  { mode: "matching", target: "Square", object: "window", options: ["Circle", "Square", "Rectangle"], hint: "A window can look like a square.", scene: "shape-world" },
  { mode: "finder", target: "Triangle", options: ["Triangle", "Oval", "Rectangle"], hint: "A triangle has 3 sides and 3 corners.", scene: "shape-world" },
  { mode: "matching", target: "Rectangle", object: "door", options: ["Rectangle", "Circle", "Triangle"], hint: "A door often looks like a rectangle.", scene: "shape-world" },
  { mode: "finder", target: "Oval", options: ["Square", "Oval", "Triangle"], hint: "An oval is stretched and round.", scene: "shape-world" },
  { mode: "matching", target: "Circle", object: "sun", options: ["Rectangle", "Circle", "Square"], hint: "The sun looks round like a circle.", scene: "shape-world" },
  { mode: "finder", target: "Rectangle", options: ["Oval", "Triangle", "Rectangle"], hint: "A rectangle has 4 sides. Opposite sides are equal.", scene: "shape-world" },
  { mode: "matching", target: "Triangle", object: "pizza slice", options: ["Triangle", "Circle", "Square"], hint: "A pizza slice can look like a triangle.", scene: "shape-world" },
  { mode: "finder", target: "Square", options: ["Circle", "Rectangle", "Square"], hint: "A square has 4 equal sides.", scene: "shape-world" },
  { mode: "matching", target: "Oval", object: "egg", options: ["Triangle", "Oval", "Rectangle"], hint: "An egg is often oval-shaped.", scene: "shape-world" }
];

function chooseSubject(subject) {
  setBuddyMood("thinking");
  document.getElementById("message").textContent =
    `${subject} mission selected! More adventures are coming soon.`;
  document.getElementById("game-section").innerHTML = `
    <div class="game-card coming-card">
      <div class="card-icon">🪐</div>
      <h2>${subject} Space Mission</h2>
      <p>Our ${subject} spaceship is being prepared. Check back soon, explorer!</p>
    </div>`;
}

function showMathGames() {
  currentGame = "";
  document.body.dataset.scene = "home";
  setBuddyMood("happy");
  document.getElementById("game-section").innerHTML = `
    <div class="game-card">
      <p class="mission-tag">SELECT YOUR MISSION</p>
      <h2>🌌 Maths Galaxy</h2>
      <p>Choose a space game and collect your star points!</p>
      <div class="subjects game-menu">
        <button class="menu-add" onclick="startGame('addition')">🍎 Fruit Planet<small>Addition</small></button>
        <button class="menu-sub" onclick="startGame('subtraction')">🛸 Asteroid Catcher<small>Subtraction</small></button>
        <button class="menu-count" onclick="startGame('counting')">⭐ Star Counter<small>Counting</small></button>
        <button class="menu-shape" onclick="startGame('shapes')">🔷 Shape Explorer<small>Shapes</small></button>
      </div>
      <p class="menu-progress">Play all four missions and earn up to 40 stars!</p>
    </div>`;
  document.getElementById("message").textContent =
    "Mission control is ready. Choose your maths adventure!";
  updateScoreboard();
}

function startGame(game) {
  currentGame = game;
  currentQuestionIndex = 0;
  questionLocked = false;
  if (game === "shapes") shapeMode = "finder";
  showQuestion();
}

function showQuestion() {
  questionLocked = false;
  setBuddyMood("happy");
  if (currentGame === "addition") showAdditionQuestion();
  if (currentGame === "subtraction") showSubtractionQuestion();
  if (currentGame === "counting") showCountingQuestion();
  if (currentGame === "shapes") showShapesQuestion();
}

function makeOptions(correct, spread = 2) {
  const values = new Set([correct]);
  while (values.size < 3) {
    const offset = Math.floor(Math.random() * (spread * 2 + 1)) - spread;
    if (offset !== 0 && correct + offset >= 0) values.add(correct + offset);
  }
  return [...values].sort(() => Math.random() - 0.5);
}

function renderQuestionShell(game, title, subtitle, content, options, questionLabel) {
  const score = scores[game];
  document.getElementById("game-section").innerHTML = `
    <div class="game-card question-card ${game}-card">
      <div class="question-topline">
        <p class="mission-tag">${questionLabel} • ${currentQuestionIndex + 1} OF 10</p>
        <span class="mini-score">⭐ ${score}/10</span>
      </div>
      <h2>${title}</h2>
      <p class="question-instruction">${subtitle}</p>
      ${content}
      <div class="answer-options">
        ${options.map(option => `<button class="answer-btn" onclick="checkAnswer(${JSON.stringify(option)})">${option}</button>`).join("")}
      </div>
      <p id="feedback" class="feedback" aria-live="polite">Choose your answer, explorer!</p>
      <div id="next-area"></div>
      <button class="back-btn" onclick="showMathGames()">← Back to Maths Galaxy</button>
    </div>`;
  document.getElementById("message").textContent = `You're playing ${GAME_TITLES[game]}!`;
}

function showAdditionQuestion() {
  const q = additionQuestions[currentQuestionIndex];
  currentQuestion = { answer: q.first + q.second };
  document.body.dataset.scene = q.scene;
  const options = makeOptions(currentQuestion.answer);
  const content = `
    <div class="adventure-scene ${q.scene}">
      <div class="object-group"><div class="group-label">GROUP 1</div><div class="objects">${q.item.repeat(q.first)}</div></div>
      <div class="plus">+</div>
      <div class="object-group"><div class="group-label">GROUP 2</div><div class="objects">${q.item.repeat(q.second)}</div></div>
    </div>
    <h2 class="equation">${q.first} + ${q.second} = ?</h2>
    <p>How many ${q.name} are there altogether?</p>`;
  renderQuestionShell("addition", q.title, "Count the objects in both groups. How many are there altogether?", content, options, "ADDITION MISSION");
}

function showSubtractionQuestion() {
  const q = subtractionQuestions[currentQuestionIndex];
  const answer = q.start - q.remove;
  currentQuestion = { answer };
  document.body.dataset.scene = "asteroids";
  const remaining = Array.from({ length: q.start - q.remove }, () => '<span class="asteroid">☄️</span>').join("");
  const removed = Array.from({ length: q.remove }, () => '<span class="asteroid removed">☄️</span>').join("");
  const options = makeOptions(answer, 3);
  const content = `
    <div class="asteroid-scene">
      <div class="asteroid-count"><span class="count-label">STARTING ASTEROIDS</span><strong>${q.start}</strong></div>
      <div class="asteroid-cloud">${Array.from({ length: q.start }, (_, i) => `<span class="asteroid asteroid-${i % 5} ${i >= q.start - q.remove ? "removed" : ""}">☄️</span>`).join("")}</div>
      <div class="asteroid-story">${q.story}</div>
      <div class="asteroid-result"><span class="remaining-label">ASTEROIDS LEFT</span><div class="remaining-objects">${remaining}</div></div>
    </div>
    <h2 class="equation">${q.start} − ${q.remove} = ?</h2>
    <p>How many asteroids are left?</p>`;
  renderQuestionShell("subtraction", q.title, "Help the spaceship count how many asteroids remain.", content, options, "SUBTRACTION MISSION");
}

function showCountingQuestion() {
  const q = countingQuestions[currentQuestionIndex];
  currentQuestion = { answer: q.count };
  document.body.dataset.scene = q.scene;
  const objects = Array.from({ length: q.count }, (_, i) => `<span class="count-object" style="--i:${i}">${q.object}</span>`).join("");
  const options = makeOptions(q.count, 3);
  const content = `
    <div class="counting-scene">
      <div class="counting-orbit orbit-one"></div><div class="counting-orbit orbit-two"></div>
      <div class="counting-objects">${objects}</div>
    </div>
    <h2 class="equation">How many ${q.name}?</h2>
    <p>Count each one carefully. You can point and count!</p>`;
  renderQuestionShell("counting", "Star Counter", "Your astronaut has found some space objects. Count them all!", content, options, "COUNTING MISSION");
}

function shapeMarkup(shape) {
  const shapes = {
    Circle: '<circle cx="50" cy="50" r="34" fill="#ff91c8"/>',
    Square: '<rect x="17" y="17" width="66" height="66" rx="5" fill="#78d5ff"/>',
    Triangle: '<path d="M50 12 L91 84 H9 Z" fill="#ffd36e"/>',
    Rectangle: '<rect x="9" y="27" width="82" height="46" rx="5" fill="#a994ff"/>',
    Oval: '<ellipse cx="50" cy="50" rx="39" ry="27" fill="#8ce5b5"/>'
  };
  return `<svg viewBox="0 0 100 100" role="img" aria-label="${shape}">${shapes[shape]}</svg>`;
}

function objectForMatch(object) {
  const drawings = {
    window: '<div class="match-object window-object"><span></span><span></span><span></span><span></span></div>',
    door: '<div class="match-object door-object"><i></i></div>',
    "pizza slice": '<div class="match-object pizza-object">🍕</div>',
    sun: '<div class="match-object sun-object">☀️</div>',
    egg: '<div class="match-object egg-object">🥚</div>'
  };
  return drawings[object] || object;
}

function showShapesQuestion() {
  const q = shapeQuestions[currentQuestionIndex];
  currentQuestion = { answer: q.target };
  document.body.dataset.scene = "shape-world";
  shapeMode = q.mode;
  let content = "";
  let subtitle = "";
  if (q.mode === "finder") {
    content = `
      <div class="shape-challenge">
        <div class="shape-large">${shapeMarkup(q.target)}</div>
        <div class="shape-prompt">What is this shape called?</div>
      </div>`;
    subtitle = "Look carefully at the shape and choose its name.";
  } else {
    content = `
      <div class="shape-challenge matching-challenge">
        <div class="match-object-area">${objectForMatch(q.object)}</div>
        <div class="shape-prompt">Which shape does this object look like?</div>
      </div>`;
    subtitle = "Match the familiar object to its shape.";
  }
  const options = q.options.map(option => `<button class="shape-option" onclick="checkAnswer('${option}')"><span class="shape-option-art">${shapeMarkup(option)}</span><strong>${option}</strong></button>`);
  renderQuestionShell("shapes", q.mode === "finder" ? "Shape Finder" : "Shape Matching", subtitle, content, options, "SHAPE MISSION");
  // Shape choices use their own illustrated buttons rather than number buttons.
  const answerArea = document.querySelector(".answer-options");
  answerArea.innerHTML = options.join("");
}

function checkAnswer(answer) {
  if (questionLocked) return;
  const correct = String(answer) === String(currentQuestion.answer);
  const feedback = document.getElementById("feedback");
  const nextArea = document.getElementById("next-area");
  const buttons = document.querySelectorAll(".answer-options button");

  if (correct) {
    questionLocked = true;
    const alreadyScored = answeredQuestions[currentGame].has(currentQuestionIndex);
    if (!alreadyScored) {
      scores[currentGame] += 1;
      answeredQuestions[currentGame].add(currentQuestionIndex);
    }
    updateScoreboard();
    setBuddyMood("celebrate");
    feedback.textContent = getCorrectMessage();
    feedback.className = "feedback correct";
    buttons.forEach(button => {
      button.disabled = true;
      if (String(button.textContent).trim() === String(answer)) button.classList.add("answer-correct");
    });
    launchConfetti();
    nextArea.innerHTML = `<button class="next-btn" onclick="nextQuestion()">${currentQuestionIndex === 9 ? "See my result 🏆" : "Next mission ➜"}</button>`;
  } else {
    setBuddyMood("confused");
    feedback.textContent = getTryAgainMessage();
    feedback.className = "feedback incorrect";
    nextArea.innerHTML = `<button class="retry-btn" onclick="retryQuestion()">Try again ↻</button>`;
    buttons.forEach(button => {
      if (String(button.textContent).trim() === String(answer)) button.classList.add("answer-wrong");
    });
  }
}

function retryQuestion() {
  const feedback = document.getElementById("feedback");
  const nextArea = document.getElementById("next-area");
  feedback.textContent = "That's okay! Take your time and try again. You can do it!";
  feedback.className = "feedback";
  nextArea.innerHTML = "";
  document.querySelectorAll(".answer-options button").forEach(button => {
    button.classList.remove("answer-wrong");
    button.disabled = false;
  });
  setBuddyMood("thinking");
}

function getCorrectMessage() {
  const messages = ["Amazing! You got it right! 🎉", "Super work, space explorer!", "Brilliant thinking! ⭐", "Mission accomplished!"];
  return messages[Math.floor(Math.random() * messages.length)];
}

function getTryAgainMessage() {
  const messages = ["Not quite! Let's try once more. 💫", "Good try! Have another look.", "Almost there, little explorer!"];
  return messages[Math.floor(Math.random() * messages.length)];
}

function nextQuestion() {
  if (currentQuestionIndex < 9) {
    currentQuestionIndex++;
    showQuestion();
  } else {
    showGameResult();
  }
}

function showGameResult() {
  document.body.dataset.scene = "celebration";
  setBuddyMood("celebrate");
  const score = scores[currentGame];
  const completed = Object.keys(scores).every(game => game === currentGame || answeredQuestions[game].size === 10);
  document.getElementById("game-section").innerHTML = `
    <div class="game-card celebration-card">
      <div class="trophy">🏆</div>
      <p class="mission-tag">MISSION COMPLETE</p>
      <h1>${GAME_TITLES[currentGame]} Completed!</h1>
      <p>You finished all 10 questions. You're a Maths Superstar!</p>
      <div class="result-score"><strong>${score}</strong><span>/ 10 stars earned in this mission</span></div>
      <div class="star-reward">⭐ ⭐ ⭐</div>
      ${completed ? '<p class="all-done">You completed every Maths mission! Amazing work! 🌈</p>' : '<p>Keep going and complete the other missions to collect all 40 stars.</p>'}
      <button class="next-btn" onclick="startGame('${currentGame}')">Play this game again 🚀</button>
      <button class="back-btn" onclick="showMathGames()">Choose another mission</button>
    </div>`;
  document.getElementById("message").textContent = "Great job! Your stars have been added to the scoreboard.";
  launchConfetti();
}

function restartGame() {
  startGame(currentGame || "addition");
}

function updateScoreboard() {
  const total = Object.values(scores).reduce((sum, value) => sum + value, 0);
  document.getElementById("total-score").textContent = total;
  Object.keys(scores).forEach(game => {
    const element = document.getElementById(`score-${game}`);
    if (element) element.textContent = `${scores[game]} / 10`;
  });
}

function setBuddyMood(mood) {
  const buddy = document.getElementById("buddy");
  if (buddy) buddy.dataset.mood = mood;
}

function launchConfetti() {
  const layer = document.createElement("div");
  layer.className = "confetti-layer";
  for (let i = 0; i < 34; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDelay = `${Math.random() * 0.35}s`;
    piece.style.setProperty("--drift", `${Math.random() * 150 - 75}px`);
    layer.appendChild(piece);
  }
  document.body.appendChild(layer);
  window.setTimeout(() => layer.remove(), 1800);
}

updateScoreboard();
