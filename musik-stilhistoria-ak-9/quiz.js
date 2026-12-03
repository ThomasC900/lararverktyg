"use strict";

const questionBank = {
  facts: [
    {"prompt":"Vad betyder enstämmig sång?","answer":"Alla följer samma melodi","options":["Alla sjunger varsin egen melodi","Kören sjunger alltid i två stämmor","En kör härmar en annan med fördröjning"],"explanation":"Flera personer kan sjunga enstämmigt tillsammans genom att följa en och samma melodi."},
    {"prompt":"På vilket språk är gregoriansk sång vanligen skriven?","answer":"Latin","options":["Franska","Italienska","Tyska"],"explanation":"Latin användes i den västliga kyrkans liturgi."},
    {"prompt":"Vad är ett melism?","answer":"Flera toner på samma stavelse","options":["Flera stavelser på samma ton","En bas som ligger kvar","En kort rytm som upprepas"],"explanation":"En och samma stavelse sträcks ut över flera toner."},
    {"prompt":"Hur börjar stämmorna i en kanon?","answer":"De börjar samma melodi vid olika tidpunkter","options":["De börjar olika melodier samtidigt","De börjar samma melodi samtidigt","De sjunger varsin lång, stillastående ton"],"explanation":"Den senare stämman tar upp melodin medan den första fortsätter."},
    {"prompt":"Vad kallas en kort rytm eller melodislinga som upprepas om och om igen?","answer":"Ostinato","options":["Crescendo","Bordun","Sats"],"explanation":"Ett ostinato är ett återkommande mönster. En bordun är en ihållande ton."},
    {"prompt":"Vilken av följande är en del av den tonsatta mässan?","answer":"Sanctus","options":["Pavane","Galliard","Konsert"],"explanation":"Sanctus hör till mässan, tillsammans med bland annat Gloria och Credo."},
    {"prompt":"Vilken dansordning var vanlig vid renässansens hov?","answer":"En långsammare dans följd av en snabbare","options":["Två danser i samma långsamma tempo","En snabbare dans följd av en långsammare","Tre danser i samma snabba tempo"],"explanation":"En lugn pavane kunde följas av en livligare galliard."},
    {"prompt":"Vad är typiskt för mycket av renässansens kyrkliga körmusik?","answer":"Flera självständiga stämmor vävs samman","options":["Kören sjunger alltid samma melodi i unison","Ett soloinstrument har huvudrollen mot orkestern","Inspelade ljud växlar med körsång"],"explanation":"När flera självständiga stämmor klingar samtidigt kallas det polyfoni eller flerstämmighet."},
    {"prompt":"Vad betyder terrassdynamik?","answer":"Ljudstyrkan växlar plötsligt mellan starkt och svagt","options":["Ljudstyrkan ökar gradvis","Tempot växlar plötsligt från snabbt till långsamt","Ljudstyrkan minskar gradvis"],"explanation":"Ljudstyrkan ändras i tydliga steg, ungefär som mellan två trappsteg."},
    {"prompt":"Hur många satser hade en barockkonsert ofta?","answer":"Tre","options":["En","Två","Fem"],"explanation":"Tre satser var vanligt, ofta i ordningen snabb, långsam, snabb."},
    {"prompt":"Vilken roll har ett soloinstrument i en barockkonsert?","answer":"Det har en framträdande roll i samspel med orkestern","options":["Det fördubblar alltid basens toner","Det spelar hela verket utan andra instrument","Det hörs endast i den sista satsen"],"explanation":"Solisten får egna framträdande partier i kontrast till eller tillsammans med ensemblen."},
    {"prompt":"Vad betyder crescendo?","answer":"Musiken blir gradvis starkare","options":["Musiken blir gradvis svagare","Musiken växlar direkt till starkt","Musiken går gradvis snabbare"],"explanation":"Crescendo beskriver en gradvis ökning av ljudstyrkan."},
    {"prompt":"Vad betyder diminuendo?","answer":"Musiken blir gradvis svagare","options":["Musiken blir gradvis starkare","Musiken växlar direkt till svagt","Musiken går gradvis långsammare"],"explanation":"Diminuendo beskriver en gradvis minskning av ljudstyrkan."},
    {"prompt":"Vilken period placerar vi Mozart i på tidslinjen?","answer":"Wienklassicismen","options":["Barocken","Romantiken","Renässansen"],"explanation":"Mozart levde 1756–1791 och hör till wienklassicismen."},
    {"prompt":"Vad ville många tonsättare under romantiken betona?","answer":"Känslor och stämningar","options":["Att rösterna alltid följde samma melodi","Att alla stycken skulle bestå av tre satser","Att musiken alltid skulle ha samma ljudstyrka"],"explanation":"Musiken kunde gestalta många känslor och skildra ett händelseförlopp."},
    {"prompt":"Vad i Chopins Regndroppspreludium kan få lyssnaren att tänka på regn?","answer":"En ton som återkommer gång på gång","options":["Inspelat regn i bakgrunden","En kanon med två stämmor","Två dansrytmer som avlöser varandra"],"explanation":"Den återkommande pianotonen kan låta som droppar som fortsätter falla."},
    {"prompt":"Vad menas med atonal musik?","answer":"Musiken saknar ett tydligt tonalt centrum","options":["Musiken använder bara en enda ton","Musiken har en bas som alltid ligger kvar","Musiken har alltid ett jämnt tempo"],"explanation":"Tonerna kretsar inte tydligt kring en grundton."},
    {"prompt":"Vilket arbetssätt hör till de musikaliska experimenten under 1900-talet?","answer":"Att använda inspelade och elektroniskt skapade ljud","options":["Att bygga alla stycken på en danssvit","Att sjunga alla melodier i unison","Att alltid spela tre satser med solist"],"explanation":"Ny teknik gjorde det möjligt att använda och bearbeta inspelade och elektroniska ljud."},
  ],
  listening: [
    {"prompt":"Hur rör sig melodin när kören sjunger tillsammans?","answer":"Rösterna följer samma melodi","options":["Kören sjunger två olika melodier samtidigt","Rösterna turas om att sjunga samma melodi som en kanon","En inspelad bas leder körens melodi"],"explanation":"Gemensam melodilinje kallas enstämmighet.","video":"ixW20479qTw","start":0},
    {"prompt":"Följ de högre tonerna. Vad gör nästa stämma när den kommer in?","answer":"Den tar upp samma melodi lite senare","options":["Den håller bara en lång baston","Den sjunger alla toner samtidigt som första stämman","Den spelar en helt ny rytm på trumma"],"explanation":"När samma melodi tas upp med fördröjning bildar stämmorna en kanon.","video":"Gsl1OKeqpbM","start":0},
    {"prompt":"Vad hör du i körmusiken?","answer":"Flera körstämmor som vävs samman","options":["En enda melodilinje för hela kören","En solocello mot en orkester","Orgel utan sång"],"explanation":"De olika stämmorna rör sig självständigt och klingar tillsammans.","video":"ZDkoGugQQkI","start":0},
    {"prompt":"Öppna galliarden och jämför med pavanen i genomgången. Vad skiljer danserna åt?","answer":"Galliarden är snabbare och livligare","options":["Galliarden är långsammare och lugnare","Pavanen är en körsång på latin","Båda spelas i samma tempo"],"explanation":"Dansparet växlar från en lugn promenaddans till en snabbare dans.","video":"J5TdAGELX_4","start":0},
    {"prompt":"Lyssna på början. Hur växlar ljudstyrkan när den första frasen återkommer?","answer":"Den växlar i tydliga steg","options":["Den växer jämnt hela tiden","Den avtar jämnt hela tiden","Den förblir på samma nivå"],"explanation":"Direkta växlingar mellan starkt och svagt är exempel på terrassdynamik.","video":"GRxofEmo3HA","start":0},
    {"prompt":"Lyssna särskilt vid 0:38–0:43. Vad händer med ljudstyrkan?","answer":"Den ökar gradvis","options":["Den minskar gradvis","Den hoppar direkt ner till svagt","Den håller sig helt oförändrad"],"explanation":"När orkestern gradvis spelar starkare hör du ett crescendo.","video":"0sGqkMU-mGQ","start":38},
    {"prompt":"Vilken detalj i pianots spel kan föra tankarna till regndroppar?","answer":"En regelbundet upprepad ton","options":["En kanon i överstämmorna","En melodi spelad på orgel","En snabb växling mellan två orkestrar"],"explanation":"Den återkommande tonen fortsätter medan pianots melodi och klang förändras.","video":"HVau-JRGirg","start":0},
    {"prompt":"Vilken beskrivning passar bäst för klangen i början?","answer":"Skiftande elektroniska klanger","options":["En kör som sjunger på latin","En ensam cello med orkester","En jämn pianovals"],"explanation":"Varèse använde bandinspelade och bearbetade ljud i Poème électronique.","video":"JLDbBqHCslw","start":0},
  ]
};

const byId = id => document.getElementById(id);
const study = byId("study");
const quiz = byId("quiz");
const studyButton = byId("show-study");
const quizButton = byId("show-quiz");
const setup = byId("quiz-setup");
const round = byId("round");
const result = byId("result");
const choices = byId("choices");
const feedback = byId("feedback");
const next = byId("next");
const quizPlay = byId("quiz-play");

let activePlayer;
let mode;
let questions;
let index;
let correct;
let streak;
let bestStreak;
let answered;

function shuffle(values) {
  const shuffled = [...values];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function stopVideo() {
  if (!activePlayer) return;
  activePlayer.container.replaceChildren();
  activePlayer.button.setAttribute("aria-expanded", "false");
  activePlayer.button.firstChild.nodeValue = "▶ Spela här";
  activePlayer = undefined;
}

function playVideo(button, container, video, start, title) {
  const wasOpen = activePlayer?.button === button;
  stopVideo();
  if (wasOpen) return;

  const frame = document.createElement("iframe");
  const parameters = new URLSearchParams({ autoplay: "1", start, rel: "0" });
  frame.src = "https://www.youtube-nocookie.com/embed/" + video + "?" + parameters;
  frame.title = title;
  frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  frame.allowFullscreen = true;
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  container.replaceChildren(frame);
  button.setAttribute("aria-expanded", "true");
  button.firstChild.nodeValue = "Stäng spelaren";
  activePlayer = { button, container };
}

function showSection(showQuiz) {
  stopVideo();
  study.hidden = showQuiz;
  quiz.hidden = !showQuiz;
  studyButton.classList.toggle("lv-choice-selected", !showQuiz);
  quizButton.classList.toggle("lv-choice-selected", showQuiz);
  studyButton.setAttribute("aria-pressed", String(!showQuiz));
  quizButton.setAttribute("aria-pressed", String(showQuiz));
  byId(showQuiz ? "quiz-title" : "study-title").focus();
}

function updateScore() {
  byId("correct-count").textContent = correct;
  byId("streak-count").textContent = streak;
  byId("progress").textContent = "Fråga " + (index + 1) + " av " + questions.length;
}

function renderQuestion() {
  stopVideo();
  const question = questions[index];
  const title = byId("question-title");
  title.textContent = question.prompt;
  byId("listen-box").hidden = !question.video;
  if (question.video) {
    const parameters = new URLSearchParams({ v: question.video, t: question.start + "s" });
    byId("quiz-link").href = "https://www.youtube.com/watch?" + parameters;
  }

  answered = false;
  updateScore();
  feedback.textContent = "";
  feedback.className = "feedback";
  next.hidden = true;
  choices.replaceChildren();
  shuffle([question.answer, ...question.options]).forEach(option => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice";
    button.textContent = option;
    button.addEventListener("click", () => checkAnswer(question, button, option));
    choices.append(button);
  });
  title.focus();
}

function checkAnswer(question, selectedButton, option) {
  if (answered) return;
  answered = true;
  const isCorrect = option === question.answer;
  if (isCorrect) {
    correct++;
    streak++;
    bestStreak = Math.max(bestStreak, streak);
  } else {
    streak = 0;
    selectedButton.classList.add("wrong");
  }
  for (const button of choices.children) {
    button.setAttribute("aria-disabled", "true");
    if (button.textContent === question.answer) button.classList.add("correct");
  }

  updateScore();
  feedback.classList.add(isCorrect ? "correct" : "wrong");
  const verdict = document.createElement("strong");
  verdict.textContent = isCorrect ? "Rätt!" : "Rätt svar är: " + question.answer + ".";
  feedback.replaceChildren(verdict, " " + question.explanation);
  next.textContent = index + 1 === questions.length ? "Visa resultat" : "Nästa fråga";
  next.hidden = false;
}

function startRound(selectedMode) {
  mode = selectedMode;
  questions = shuffle(questionBank[mode]);
  index = 0;
  correct = 0;
  streak = 0;
  bestStreak = 0;
  setup.hidden = true;
  result.hidden = true;
  round.hidden = false;
  renderQuestion();
}

function advance() {
  if (!answered) return;
  index++;
  if (index < questions.length) {
    renderQuestion();
    return;
  }

  stopVideo();
  round.hidden = true;
  result.hidden = false;
  byId("result-score").textContent = "Du fick " + correct + " rätt av " + questions.length + ".";
  byId("result-streak").textContent = "Som mest hade du " + bestStreak + " rätt i rad.";
  byId("result-title").focus();
}

for (const button of document.querySelectorAll(".study-play")) {
  button.hidden = false;
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", () => {
    const item = button.closest("li");
    playVideo(button, item.querySelector(".player"), button.dataset.video, button.dataset.start, item.querySelector("strong").textContent);
  });
}
quizPlay.setAttribute("aria-expanded", "false");
quizPlay.addEventListener("click", () => {
  const question = questions[index];
  playVideo(quizPlay, byId("quiz-player"), question.video, question.start, "Musikexempel till lyssningsfrågan");
});
document.querySelector(".mode-nav").hidden = false;
byId("train-bottom").hidden = false;
byId("train-bottom").addEventListener("click", () => showSection(true));
studyButton.addEventListener("click", () => showSection(false));
quizButton.addEventListener("click", () => showSection(true));
byId("start-facts").addEventListener("click", () => startRound("facts"));
byId("start-listening").addEventListener("click", () => startRound("listening"));
next.addEventListener("click", advance);
byId("restart").addEventListener("click", () => startRound(mode));
byId("change-mode").addEventListener("click", () => {
  result.hidden = true;
  setup.hidden = false;
  byId("start-facts").focus();
});
