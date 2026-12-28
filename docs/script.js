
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
    ["Meccha Chameleon (for Windows)", "June", "", ""],
    ["Control Resonant", "September (24th)", "", ""],
    ["Big Walk", "August", "", ""],
    ["Pokemon Pokopia", "March", "", ""]
  ],

  // $400 BLITZ
  [
   ["Iron Lung", "January", "", ""],
    ["The Odyssey", "July", "", ""],
    ["Project Hail Mary", "March", "", ""],
    ["Backrooms", "May", "", ""],
    ["Resident Evil", "September", "", ""]
  ],

  // $600 BLITZ
  [
    ["Stateside (Pinkpantheress & Zara Larsson) \n expectations (Olivia Rodrigo ft Chappel Roan) \n When Did You Get Hot (Sabrina Carpenter)", "expectations", "", ""],
    ["Animal (KATSEYE) \n Lush Life (Zara Larsson) \n Swim (BTS)", "Animal", "", ""],
    ["Hit the Wall (Gracie Abrams) \n So Easy (To Fall in Love) (Olivia Dean) \n Click Clack Symphony (RAYE)", "Click Clack Symphony", "", ""],
    ["I Had Some Help (Post Malone & Morgan Wallen) \n Boston (Stella Lefty) \n Days Like These (Luke Combs)", "I Had Some Help", "", ""],
    ["Last Christmas (Wham!) \n Snowman (Sia) \n The Christmas Song (Merry Christmas to You) (Nat King Cole)", "Snowman", "", ""]
  ],

  // $800 BLITZ
  [
    ["Magnezone", "No", "image/magnezone.jpg", ""],
    ["Eelektross", "Yes", "image/eelektross.png", ""],
    ["Galarian Weezing", "Yes", "image/gal-weezin.png", ""],
    ["Mega Absol", "No", "image/absol-mega.jpg", ""],
    ["Vibrava", "Yes", "image/vibrava.png", ""]
  ],

  // $1000 BLITZ
  [
    ["Mac", "Earth", "", ""],
    ["Nikhil", "Fire", "", ""],
    ["Zaki", "Air", "", ""],
    ["Owen", "Earth", "", ""],
    ["Rye", "Fire", "", ""]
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
   ["What day was my grad party?", "June 19"],
   ["What day was Baxter’s goodbye party?", "August 29"],
    ["What day was the first beach trip of 2026?", "May 31"],
    ["When was the final Cyberpunk session?", "July 26"],
    ["What day was astrosquad formed? (+- 2 days)", "September 3, 2020"]
  ],

  [
   ["When was recreational weed legalized in Canada?", "2018"],
   ["When did Facebook become Meta?", "2021 (October 28)"],
    ["What was the only year Jackspecticeye was featured on Youtube Rewind?", "2016"],
    ["What year was Die Hard released?", "1988"],
    ["What year did Garry’s Mod get released as a standalone game on Steam?", "2006"]
  ],

  [
    ["Who is this?", "Sam","image/sam.jpg"],
    ["Who is this?", "Jensen Huang", "image/jensen.png"],
    ["What is this?", "The Cost of Silver","image/slv.png"],
    ["Who is this?", "Cora","image/cora.jpg"],
    ["Who is this?", "Ethan Klein","image/ethan-klein.jpg"]
  ],

  [
    ["Where’s Waldo?", "-"],
    ["Solve a random connections", "-"],
      ["2-star Level 2-1 in Overcooked", "-"],
    ["Complete a level of Geometry Dash", "-"],
   ["Kill a White-Haired Lynel with my current loadout", "-"]
  ],

  [
    ["Who did the Milwaukee Brewers defeat in October to win the 2026 World Series?", "Tampa Bay Rays"],
    ["How many games was the WNBA Valkyries vs Dream championship series?", "7"],
    ["Who is currently last in the NHL Metropolitan division?", "Pittsburgh Penguins"],
    ["Who won the 2026 NBA Finals MVP?", "Jalen Brunson"],
    ["How many medals did Norway win in the 2026 Winter Olympics?", "41"]
  ]

];


// ROUND 2 - DOUBLE JEOPARDY

const round2Questions = [

  [
      ["Which did the majority of wells say they could throw further: a folding chair or paperback copy of “Bridge to Terabithia”?", "Folding Chair"],
    ["Would the majority of wells rather have constipation or diarrhea for the rest of their poops?", "Constipation"],
    ["What came first place in the battle royale poll?", "Physical Game Cartridges"],
         ["What crayon colour did people most want to eat?", "Blue or Purple"],
    ["What came 2nd place in the battle royale poll?", "Breakfast"]

  ],

  [
    [" A baseball is batted vertically with an initial speed of 45 m/s. Calculate the time before it returns to the level at which it started.", "9.2 s"],
    ["-", "-","image/qm-q.png","image/qm-a.png"],
    ["-", "a -198.7 J/K","image/thermo-q.png"],
    ["Name 2 soil classification categories", "Odour, Colour, Aggregates (size, how many), Moisture, Texture, Organic content, Ad-mixing"],
    ["The intermediate host of a digenia is a: \n a) worm \n b) snail \n c) dog \n d) crab ", "b) snail"]
  ],

  [
    ["Across all of wells, how many houses/apartments are we in?", "14"],
    ["How many quotes were sent in the quotes channel in 2026?", "91"],
    ["How many Gemini sun signs are in Wells?", "???"],
    ["How many messages has zaki sent into memes since the start of 2026? (+- 3)", "82"],
    ["How many pings have I sent in book club announcements since the start of 2026? (+-3)", "45"]
  ],

  [
   ["Atoms Smash Japan", "World War II"],
    ["Musk's SpaceX says it restricted satellite speeds in [where] over drone warfare", "Ukraine"],
    ["Trump Threatens to Make the Strait of Hormuz a U.S. Territory. Can He?", "Iran"],
    ["Coup-plotting oil fixer in a rush to save Trump’s [where] misadventure", "Venuzeula"],
    ["It’s Not Genocide, Stupid", "Israel"]
  ],
   
  [
    ["What is the capital of Australia?", "Canberra"],
    ["Which country has the most natural lakes?", "Canada"],
    ["What is the longest river in South America?", "Amazon River"],
    ["Which continent contains the Sahara Desert?", "Africa"],
    ["What is the capital of South Korea?", "Seoul"]
  ],


];

const finalJeopardy = {
  category: "Sam Pics",

  question: "How many individual Sam pics have been sent since the start of 2026? (+- 3)",

  answer: "42",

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
  blitzAnswerRecorded = false;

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

  document.getElementById("blitzAnswerButtons").classList.add("hidden");

  // Reset all team buttons
  document.querySelectorAll("#blitzNextTeamButton button")
    .forEach(button => {
      button.style.display = "inline-block";
    });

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

  if (blitzTeamsTried.includes(team)) return;

  blitzTeamNumber = team;
  blitzTeamsTried.push(team);

  blitzCorrectAnswers = 0;
  blitzQuestionNumber = 0;
  blitzAnswerRecorded = false;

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

  blitzAnswerRecorded = false;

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

  document.getElementById("blitzAnswerButtons")
    .classList.remove("hidden");

  document.getElementById("blitzNextButton")
    .classList.add("hidden");

  document.getElementById("blitzMessage").textContent = "";

}


/* =================================
   RECORD ANSWER
================================= */

function recordBlitzAnswer(isCorrect) {

  if (blitzComplete || blitzTeamNumber === null) return;

  // Prevent duplicate answers
  if (blitzAnswerRecorded) return;

  blitzAnswerRecorded = true;

  if (isCorrect) {
    blitzCorrectAnswers++;
  }

  document.getElementById("blitzAnswerButtons")
    .classList.add("hidden");

  document.getElementById("blitzMessage").textContent =
    isCorrect ? "CORRECT!" : "INCORRECT!";

  // Three correct answers wins
  if (blitzCorrectAnswers >= 3) {
    blitzTeamWins();
    return;
  }

  document.getElementById("blitzNextButton")
    .classList.remove("hidden");

}


/* =================================
   NEXT BLITZ QUESTION
================================= */

function nextBlitzQuestion() {

  if (blitzComplete || blitzTeamNumber === null) return;

  // Must record an answer first
  if (!blitzAnswerRecorded) return;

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

  if (blitzComplete) return;

  scores[blitzTeamNumber - 1] += blitzTileValue;

  updateScores();

  blitzComplete = true;

  document.getElementById("blitzProgress").textContent =
    "BLITZ COMPLETE";

  document.getElementById("blitzQuestion").textContent =
    "BLITZ ROUND COMPLETE!";

  document.getElementById("blitzMessage").textContent =
    "WINNER: " + (
      document.getElementById("team" + blitzTeamNumber + "Name").value ||
      "Team " + blitzTeamNumber
    );

  document.getElementById("blitzAnswerButtons")
    .classList.add("hidden");

  document.getElementById("blitzNextTeamButton")
    .classList.add("hidden");

  document.getElementById("blitzNextButton")
    .classList.add("hidden");

  document.getElementById("blitzFinishButton")
    .classList.remove("hidden");

}


/* =================================
   TEAM FAILS BLITZ
================================= */

function blitzTeamFailed() {

  document.getElementById("blitzProgress").textContent =
    "TEAM ATTEMPT COMPLETE";

  document.getElementById("blitzQuestion").textContent =
    "This team's attempt is finished.";

  document.getElementById("blitzAnswerButtons")
    .classList.add("hidden");

  document.getElementById("blitzNextButton")
    .classList.add("hidden");

  document.getElementById("blitzMessage").textContent =
    "Correct answers: " + blitzCorrectAnswers + "/5";

  // Show remaining teams
  const buttons = document.querySelectorAll(
    "#blitzNextTeamButton button"
  );

  buttons.forEach((button, index) => {

    const team = index + 1;

    button.style.display =
      blitzTeamsTried.includes(team) ? "none" : "inline-block";

  });

  if (blitzTeamsTried.length === 3) {

    document.getElementById("blitzNextTeamButton")
      .classList.add("hidden");

    document.getElementById("blitzFinishButton")
      .classList.remove("hidden");

  } else {

    document.getElementById("blitzNextTeamButton")
      .classList.remove("hidden");

  }

}


/* =================================
   NEXT TEAM
================================= */

function startNextBlitzTeam(team) {

  if (blitzComplete || blitzTeamsTried.includes(team)) return;

  startBlitzTeam(team);

}


/* =================================
   FINISH BLITZ
================================= */

function finishBlitz() {

  if (!blitzTile) return;

  blitzComplete = true;

  blitzTile.classList.add("used");

  document.getElementById("blitzBox").classList.add("hidden");

  document.getElementById("blitzQuestion").textContent = "";
  document.getElementById("blitzProgress").textContent = "";

  const remaining =
    document.querySelectorAll("#board .tile:not(.used)");

  if (remaining.length === 0) {

    if (currentRound === 1) {
      showRoundTransition();
    } else {
      startFinalJeopardy();
    }

  } else {

    document.getElementById("board").style.display = "grid";

  }

}



buildBoard();

updateScores();
