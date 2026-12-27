
/* =================================
   JEOPARDY QUESTIONS
================================= */

// ROUND 1 CATEGORIES

const round1Categories = [
  "Days of 2026",
  "History, Kind Of",
  "What is THAT",
  "Gamer Challenge",
  "Sports"
];


// ROUND 2 CATEGORIES

const round2Categories = [
  "Polls",
  "Academic Weapons",
  "How Many",
  "Armed Conflicts",
  "Blitzin"
];


// Current categories

let categories = round1Categories;

/* =================================
   BLITZ QUESTIONS - ROUND 2 SPORTS
================================= */

const blitzQuestions = [

  // $200 BLITZ
  [
    ["Grand Theft Auto IV", "November", "", ""],
    ["How many players are on a basketball team on the court?", "5", "", ""],
    ["What colour card means a player is sent off in soccer?", "Red", "", ""],
    ["In which sport would you perform a slam dunk?", "Basketball", "", ""],
    ["How many holes are in a standard round of golf?", "18", "", ""]
  ],

  // $400 BLITZ
  [
    ["What country invented judo?", "Japan", "", ""],
    ["How many rings are on the Olympic flag?", "5", "", ""],
    ["What trophy is awarded to NHL champions?", "Stanley Cup", "", ""],
    ["In which sport is a shuttlecock used?", "Badminton", "", ""],
    ["How many points is a touchdown worth?", "6", "", ""]
  ],

  // $600 BLITZ
  [
    ["What is the maximum score with three darts in one turn?", "180", "", ""],
    ["Which country hosts the Tour de France?", "France", "", ""],
    ["What is the national sport of Japan?", "Sumo wrestling", "", ""],
    ["How many players are on a baseball team in the field?", "9", "", ""],
    ["What sport uses the terms birdie and eagle?", "Golf", "", ""]
  ],

  // $800 BLITZ
  [
    ["What is the diameter of a basketball hoop in inches?", "18", "", ""],
    ["Which country won the first FIFA World Cup?", "Uruguay", "", ""],
    ["In which sport would you use a foil, épée or sabre?", "Fencing", "", ""],
    ["How many minutes are in a standard professional soccer match?", "90", "", ""],
    ["What is the term for three strikes in a row in bowling?", "Turkey", "", ""]
  ],

  // $1000 BLITZ
  [
    ["Which athlete is nicknamed The Lightning Bolt?", "Usain Bolt", "", ""],
    ["What is the only Grand Slam tennis tournament played on clay?", "French Open", "", ""],
    ["In which sport is the Ryder Cup contested?", "Golf", "", ""],
    ["What country hosted the 2016 Summer Olympics?", "Brazil", "", ""],
    ["How many events are in a decathlon?", "10", "", ""]
  ]

];

/*
Each question uses this format:

[
  "Question",
  "Answer",
  "Question image (optional)",
  "Answer image (optional)"
]

Image paths are relative to docs/.
*/

// ROUND 1

const round1Questions = [

  [
    ["What planet is known as the Red Planet?", "Mars"],
    ["What gas do plants absorb?", "Carbon dioxide"],
    ["What is H2O commonly called?", "Water"],
    ["What is the center of an atom called?", "The nucleus"],
    ["What is the closest star to Earth?", "The Sun"]
  ],

  [
    ["Who was the first US president?", "George Washington"],
    ["In what year did World War II end?", "1945"],
    ["Which civilization built the pyramids of Giza?", "The Egyptians"],
    ["Who was known as the Maid of Orleans?", "Joan of Arc"],
    ["Where did the Renaissance begin?", "Italy"]
  ],

  [
    ["Who played Jack in Titanic?", "Leonardo DiCaprio"],
    ["What is the snowman's name in Frozen?", "Olaf"],
    ["Which movie features Darth Vader?", "Star Wars"],
    ["What is the cowboy's name in Toy Story?", "Woody"],
    ["Which superhero is known as the Dark Knight?", "Batman"]
  ],

  [
    ["What is the capital of France?", "Paris"],
    ["What is the largest ocean?", "Pacific Ocean"],
    ["Which country has the city of Tokyo?", "Japan"],
    ["What is the smallest continent?", "Australia"],
    ["Which river runs through Egypt?", "The Nile"]
  ],

  [
    ["How many players are on a soccer team?", "11"],
    ["How many rings are on the Olympic flag?", "5"],
    ["In which sport is the term love used?", "Tennis"],
    ["What sport uses a puck?", "Hockey"],
    ["How many bases are on a baseball field?", "4"]
  ]

];


// ROUND 2 - DOUBLE JEOPARDY

const round2Questions = [

  [
    ["What is the largest planet?", "Jupiter"],
    ["What is the chemical symbol for gold?", "Au"],
    ["What is the hardest natural substance?", "Diamond"],
    ["What is the process of plants making food?", "Photosynthesis"],
    ["What is the closest large galaxy to the Milky Way?", "Andromeda"]
  ],

  [
    ["Who was the first woman to fly solo across the Atlantic?", "Amelia Earhart"],
    ["In what year did the Berlin Wall fall?", "1989"],
    ["Who was the first emperor of Rome?", "Augustus"],
    ["Which ship sank in 1912?", "Titanic"],
    ["Who painted the Mona Lisa?", "Leonardo da Vinci"]
  ],

  [
    ["Which movie features Forrest Gump?", "Forrest Gump"],
    ["Who directed Jurassic Park?", "Steven Spielberg"],
    ["What is the fictional African country in Black Panther?", "Wakanda"],
    ["Which actor played Iron Man?", "Robert Downey Jr."],
    ["What is Harry Potter's owl called?", "Hedwig"]
  ],

  [
    ["What is the capital of Australia?", "Canberra"],
    ["Which country has the most natural lakes?", "Canada"],
    ["What is the longest river in South America?", "Amazon River"],
    ["Which continent contains the Sahara Desert?", "Africa"],
    ["What is the capital of South Korea?", "Seoul"]
  ],

  [
    ["How many holes are in a standard golf round?", "18"],
    ["What country is credited with inventing table tennis?", "England"],
    ["How many points is a touchdown worth?", "6"],
    ["What sport uses a pommel horse?", "Gymnastics"],
    ["How long is an Olympic swimming pool?", "50 metres"]
  ]

];

const finalJeopardy = {
  category: "Famous Landmarks",

  question: "Which famous landmark was gifted to the United States by France?",

  answer: "The Statue of Liberty",

  questionImage: "",

  answerImage: ""
};


/* =================================
   GAME VARIABLES
================================= */

let currentRound = 1;

let currentQuestions = round1Questions;

let currentValue = 0;

let currentQuestion = null;

let scores = [0, 0, 0];

let selectedTeam = null;

 /* =================================
   BLITZ GAME VARIABLES
================================= */

let blitzTile = null;
let blitzTileValue = 0;

let blitzQuestionSet = [];
let blitzQuestionNumber = 0;

let blitzTeamNumber = null;
let blitzTeamsTried = [];

let blitzCorrectAnswers = 0;
let blitzTeamsRemaining = [1, 2, 3];

let blitzComplete = false;


/* =================================
   BOARD CREATION
================================= */

const board = document.getElementById("board");

function buildBoard() {

  board.innerHTML = "";

  // Category headings

  categories.forEach(category => {

    const heading = document.createElement("div");

    heading.className = "category";

    heading.textContent = category;

    board.appendChild(heading);

  });


  // Question tiles

  for (let row = 0; row < 5; row++) {

    for (let col = 0; col < 5; col++) {

      const tile = document.createElement("div");

      tile.className = "tile";

      tile.textContent =
        "$" + ((row + 1) * 100 * currentRound);

      tile.onclick = () => {

  if (currentRound === 2 && col === 4) {

    startBlitz(col, row, tile);

  } else {

    openQuestion(col, row, tile);

  }

};

      board.appendChild(tile);

    }

  }

}


/* =================================
   OPEN QUESTION
================================= */

function openQuestion(category, row, tile) {

  if (tile.classList.contains("used")) return;

  currentValue = (row + 1) * 100 * currentRound;

  currentQuestion = tile;

  const data = currentQuestions[category][row];

  document.getElementById("category").textContent =
    categories[category] + " - $" + currentValue;

  document.getElementById("question").textContent = data[0];

  // Question image

  const questionImage =
    document.getElementById("questionImage");

  if (data[2]) {

    questionImage.src = data[2];

    questionImage.style.display = "block";

  } else {

    questionImage.style.display = "none";

    questionImage.removeAttribute("src");

  }

  // Answer text

  document.getElementById("answer").textContent = data[1];

  document.getElementById("answer").style.display = "none";

  // Answer image

  const answerImage =
    document.getElementById("answerImage");

  if (data[3]) {

    answerImage.src = data[3];

    answerImage.style.display = "none";

  } else {

    answerImage.style.display = "none";

    answerImage.removeAttribute("src");

  }

   // Update team names on scoring buttons
   
   for (let i = 1; i <= 3; i++) {
   
     document.getElementById("questionTeam" + i).textContent =
       document.getElementById("team" + i + "Name").value ||
       "Team " + i;
   
   }
   
  // Show question screen

  board.style.display = "none";

  document.getElementById("questionBox").classList.remove("hidden");

}


/* =================================
   REVEAL ANSWER
================================= */

function showAnswer() {

  document.getElementById("answer").style.display = "block";

  const answerImage =
    document.getElementById("answerImage");

  if (answerImage.getAttribute("src")) {

    answerImage.style.display = "block";

  }

}


/* =================================
   SCOREKEEPING
================================= */

function score(team, result) {

  scores[team - 1] += currentValue * result;

  updateScores();

}

function adjustScore(team, amount) {

  scores[team - 1] += amount;

  updateScores();

}

function updateScores() {

  for (let i = 1; i <= 3; i++) {

    document.getElementById("score" + i).textContent =
      "$" + scores[i - 1];

    const finalScore = document.getElementById("finalScore" + i);

    if (finalScore) {
      finalScore.textContent = "$" + scores[i - 1];
    }

  }

}


/* =================================
   CLOSE QUESTION
================================= */


function closeQuestion() {

  currentQuestion.classList.add("used");

  document.getElementById("questionBox").classList.add("hidden");

  const remaining =
    document.querySelectorAll("#board .tile:not(.used)");

  if (remaining.length === 0) {

    if (currentRound === 1) {

      showRoundTransition();

    } else {

      startFinalJeopardy();

    }

  } else {

    board.style.display = "grid";

  }

}



/* =================================
   ROUND 2 TRANSITION
================================= */

function showRoundTransition() {

  board.style.display = "none";

  document.getElementById("roundTransition")
    .classList.remove("hidden");

}

function startRound2() {

  currentRound = 2;

  currentQuestions = round2Questions;

   categories = round2Categories;

  document.getElementById("roundTransition")
    .classList.add("hidden");

  document.getElementById("roundTitle").textContent =
    "DOUBLE JEOPARDY - ROUND 2";

  buildBoard();

  board.style.display = "grid";

}


/* =================================
   FINAL JEOPARDY
================================= */

let finalStep = 1;


// Start Final Jeopardy after Round 2

function startFinalJeopardy() {

  board.style.display = "none";

  document.getElementById("roundTitle").textContent =
    "FINAL JEOPARDY";

  // Show team names and scores on answer screen

  document.getElementById("finalJeopardy")
    .classList.remove("hidden");

  finalStep = 1;

  showFinalStep();

}


// Display the current Final Jeopardy screen

function showFinalStep() {

  // Hide all Final Jeopardy steps
  for (let i = 1; i <= 4; i++) {

    document.getElementById("finalStep" + i)
      .classList.add("hidden");

  }

  // Show the current step
  document.getElementById("finalStep" + finalStep)
    .classList.remove("hidden");

  // Update team names
  for (let i = 1; i <= 3; i++) {

    document.getElementById("finalTeam" + i + "Name").textContent =
      document.getElementById("team" + i + "Name").value ||
      "Team " + i;

  }


  // Fill in the category

  document.getElementById("finalCategory").textContent =
    finalJeopardy.category;


  // Fill in the question

  document.getElementById("finalQuestionText").textContent =
    finalJeopardy.question;


  // Fill in the answer

  document.getElementById("finalAnswer").textContent =
    finalJeopardy.answer;


  // Optional images

  const qImage =
    document.getElementById("finalQuestionImage");

  const aImage =
    document.getElementById("finalAnswerImage");

  qImage.style.display = "none";
  aImage.style.display = "none";

  if (finalJeopardy.questionImage) {

    qImage.src = finalJeopardy.questionImage;
    qImage.style.display = "block";

  }

  if (finalJeopardy.answerImage) {

    aImage.src = finalJeopardy.answerImage;
    aImage.style.display = "block";

  }

}


// Move to the next screen

function nextFinalStep() {

  if (finalStep < 4) {

    finalStep++;

    showFinalStep();

  }

}



/* =================================
   FINISH GAME
================================= */

function finishGame() {

  document.getElementById("finalJeopardy")
    .classList.add("hidden");

  document.getElementById("gameComplete")
    .classList.remove("hidden");

  const names = [];

  for (let i = 1; i <= 3; i++) {

    names.push(
      document.getElementById("team" + i + "Name").value ||
      "Team " + i
    );

  }

  document.getElementById("finalScores").textContent =
    names.map((name, i) =>
      name + ": $" + scores[i]
    ).join(" | ");

  const highestScore = Math.max(...scores);

  const winners = names.filter((name, i) =>
    scores[i] === highestScore
  );

  document.getElementById("winner").textContent =
    winners.length === 1
      ? winners[0] + " WINS!"
      : "IT'S A TIE: " + winners.join(", ") + "!";

}


/* =================================
   START GAME
================================= */

/* =================================
   BLITZ GAME FUNCTIONS
================================= */


/* =================================
   START BLITZ
================================= */

function startBlitz(category, row, tile) {

  blitzTile = tile;

  blitzTileValue = (row + 1) * 100 * currentRound;

  blitzQuestionSet = blitzQuestions[row];

  blitzQuestionNumber = 0;

  blitzTeamNumber = null;

  blitzTeamsTried = [];

  blitzCorrectAnswers = 0;

  blitzComplete = false;

  document.getElementById("board").style.display = "none";

  document.getElementById("questionBox").classList.add("hidden");

  document.getElementById("blitzBox").classList.remove("hidden");

  document.getElementById("blitzTileValue").textContent =
    "BLITZ - $" + blitzTileValue;

  document.getElementById("blitzTeamSelection").classList.remove("hidden");

  document.getElementById("blitzTeamName").textContent = "";

  document.getElementById("blitzQuestion").textContent = "";

  document.getElementById("blitzProgress").textContent = "";

  document.getElementById("blitzMessage").textContent = "";

  document.getElementById("blitzNextButton").classList.add("hidden");

  document.getElementById("blitzNextTeamButton").classList.add("hidden");

  document.getElementById("blitzFinishButton").classList.add("hidden");

}


/* =================================
   SELECT FIRST TEAM
================================= */

function selectBlitzTeam(team) {

  if (blitzTeamsTried.includes(team)) return;

  startBlitzTeam(team);

}


/* =================================
   START A TEAM'S ATTEMPT
================================= */

function startBlitzTeam(team) {

  blitzTeamNumber = team;

  blitzTeamsTried.push(team);

  blitzCorrectAnswers = 0;

  blitzQuestionNumber = 0;

  document.getElementById("blitzTeamName").textContent =
    document.getElementById("team" + team + "Name").value ||
    "Team " + team;

  document.getElementById("blitzTeamSelection").classList.add("hidden");

  document.getElementById("blitzNextTeamButton").classList.add("hidden");

  document.getElementById("blitzFinishButton").classList.add("hidden");

  showBlitzQuestion();

}


/* =================================
   DISPLAY BLITZ QUESTION
================================= */

function showBlitzQuestion() {

  const data = blitzQuestionSet[blitzQuestionNumber];

  document.getElementById("blitzProgress").textContent =
    "QUESTION " + (blitzQuestionNumber + 1) + " OF 5";

  document.getElementById("blitzQuestion").textContent =
    data[0];

  const image = document.getElementById("blitzQuestionImage");

  if (data[2]) {

    image.src = data[2];

    image.style.display = "block";

  } else {

    image.style.display = "none";

    image.removeAttribute("src");

  }

  document.getElementById("blitzNextButton").classList.add("hidden");

}


/* =================================
   HOST RECORDS ANSWER
================================= */

// Called by the HOST screen only.
// Pass true for correct and false for incorrect.

function recordBlitzAnswer(isCorrect) {

  if (blitzComplete || blitzTeamNumber === null) return;

  if (isCorrect) {

    blitzCorrectAnswers++;

  }

  // Team wins with 3 correct answers

  if (blitzCorrectAnswers >= 3) {

    blitzTeamWins();

    return;

  }

  // Move to the next question

  blitzQuestionNumber++;

  if (blitzQuestionNumber < 5) {

    showBlitzQuestion();

  } else {

    blitzTeamFailed();

  }

}


/* =================================
   TEAM WINS BLITZ
================================= */

function blitzTeamWins() {

  // Award the tile value to the winning team
  scores[blitzTeamNumber - 1] += blitzTileValue;

  // Update scoreboard
  updateScores();

  blitzComplete = true;

  document.getElementById("blitzProgress").textContent =
    "BLITZ COMPLETE";

  document.getElementById("blitzQuestion").textContent =
    "BLITZ ROUND COMPLETE!";

  document.getElementById("blitzNextTeamButton").classList.add("hidden");

  document.getElementById("blitzNextButton").classList.add("hidden");

  document.getElementById("blitzFinishButton").classList.remove("hidden");

}


/* =================================
   TEAM FAILS BLITZ
================================= */

function blitzTeamFailed() {

  document.getElementById("blitzProgress").textContent =
    "TEAM ATTEMPT COMPLETE";

  document.getElementById("blitzQuestion").textContent =
    "This team's attempt is finished.";

  document.getElementById("blitzNextTeamButton").classList.remove("hidden");

  document.getElementById("blitzNextButton").classList.add("hidden");

  // Hide teams that have already attempted

  for (let i = 1; i <= 3; i++) {

    const button =
      document.querySelector(
        `#blitzNextTeamButton button:nth-child(${i})`
      );

    button.style.display =
      blitzTeamsTried.includes(i) ? "none" : "inline-block";

  }

  // If everyone has tried, allow the host to finish

  if (blitzTeamsTried.length === 3) {

    document.getElementById("blitzNextTeamButton").classList.add("hidden");

    document.getElementById("blitzFinishButton").classList.remove("hidden");

  }

}


/* =================================
   NEXT TEAM
================================= */

function startNextBlitzTeam(team) {

  if (blitzTeamsTried.includes(team)) return;

  startBlitzTeam(team);

}


/* =================================
   FINISH BLITZ
================================= */

function finishBlitz() {

  blitzComplete = true;

  blitzTile.classList.add("used");

  document.getElementById("blitzBox").classList.add("hidden");

  document.getElementById("blitzQuestion").textContent = "";

  document.getElementById("blitzProgress").textContent = "";

  document.getElementById("board").style.display = "grid";

  const remaining =
    document.querySelectorAll("#board .tile:not(.used)");

  if (remaining.length === 0) {

    startFinalJeopardy();

  }

}


buildBoard();

updateScores();
