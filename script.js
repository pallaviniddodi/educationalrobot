
function chooseSubject(subject) {
    document.getElementById("message").innerText =
        "Yay! Let's start learning " + subject + "! 🎉";
}

function showMathGames() {

    document.getElementById("game-section").innerHTML = `
        <h2>🌈 Welcome to Maths World!</h2>
        <p>Choose a game to play!</p>

        <div class="subjects">
            <button onclick="startGame('addition')">
                🍎 Fruit Basket (special)
            </button>

            <button onclick="startGame('subtraction')">
                🐦 Flying Birds
            </button>

            <button onclick="startGame('counting')">
                🎈 Number Balloons
            </button>

            <button onclick="startGame('shapes')">
                🔺 Shape Monster
            </button>
        </div>
    `;

    document.getElementById("message").innerText =
        "Let's have fun learning Maths! 🎉";
}


function startGame(game) {

    if (game === "addition") {
        currentQuestionIndex = 0;
        showFruitBasket();
    } else {
        document.getElementById("game-section").innerHTML =
            "<h2>Coming soon! 🎮</h2>";
    }
}


let currentQuestionIndex = 0;


const additionQuestions = [
    {
        first: 3,
        second: 2,
        title: "Fruit Basket Challenge 🍎",
        item: "🍎",
        scene: "fruit",
        name: "Apples"
    },
    {
        first: 2,
        second: 3,
        title: "Balloon Party 🎈",
        item: "🎈",
        scene: "balloon",
        name: "Balloons"
    },
    {
        first: 3,
        second: 2,
        title: "Number Train 🚂",
        item: "🚃",
        scene: "train",
        name: "Coaches"
    },
    {
        first: 4,
        second: 2,
        title: "Butterfly Garden 🦋",
        item: "🦋",
        scene: "butterfly",
        name: "Butterflies"
    },
    {
        first: 3,
        second: 4,
        title: "Underwater Adventure 🐠",
        item: "🐠",
        scene: "ocean",
        name: "Fish"
    }
];



function showFruitBasket() {

    let q = additionQuestions[currentQuestionIndex];
    document.body.dataset.scene = q.scene;

    let correctAnswer = q.first + q.second;

    let options = [
        correctAnswer - 1,
        correctAnswer,
        correctAnswer + 1
    ];

    options.sort(() => Math.random() - 0.5);

    document.getElementById("game-section").innerHTML = `

        <div class="game-card">

            <h2>${q.title}</h2>

            <p>Question ${currentQuestionIndex + 1}
            of ${additionQuestions.length}</p>

            <p>Let's play and count together!</p>

            <div class="adventure-scene ${q.scene}">

                <div class="object-group">
                    ${q.item.repeat(q.first)}
                </div>

                <div class="plus">+</div>

                <div class="object-group">
                    ${q.item.repeat(q.second)}
                </div>

            </div>

            <h2>${q.first} + ${q.second} = ?</h2>

            <p>
                How many ${q.name.toLowerCase()}
                are there altogether?
            </p>

            <div class="answer-options">

                ${options.map(option => `
                    <button onclick="checkAnswer(${option})">
                        ${option}
                    </button>
                `).join("")}

            </div>

            <p id="feedback">Choose your answer! 😊</p>

            <div id="next-area"></div>

        </div>
    `;
}



function checkAnswer(answer) {

    let q = additionQuestions[currentQuestionIndex];

    let correctAnswer = q.first + q.second;

    let feedback = document.getElementById("feedback");

    let nextArea = document.getElementById("next-area");

    if (answer === correctAnswer) {

        feedback.innerHTML =
            "🎉 Hurray! Correct answer! Excellent work! ⭐";

        feedback.style.color = "green";

        nextArea.innerHTML = `
            <button onclick="nextQuestion()">
                ➡️ Next Question
            </button>
        `;

    } else {

        feedback.innerHTML =
            "❌ Oops! That's not correct. Try once more! 😊";

        feedback.style.color = "red";

        nextArea.innerHTML = `
            <button onclick="showFruitBasket()">
                🔄 Try Again
            </button>
        `;
    }
}


function nextQuestion() {

    currentQuestionIndex++;

    if (currentQuestionIndex < additionQuestions.length) {

        showFruitBasket();

    } else {

        document.getElementById("game-section").innerHTML = `
            <div class="game-card">
                <h1>🏆 Congratulations!</h1>
                <h2>You completed all the questions!</h2>
                <p>You're an Addition Superstar! 🌟</p>

                <button onclick="restartGame()">
                    🔄 Play Again
                </button>
            </div>
        `;
    }
}


function restartGame() {

    currentQuestionIndex = 0;
    showFruitBasket();
}


