"use strict";

const commons = filename => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(filename);
const instruments = [
  {
    id: "didgeridoo", name: "Didgeridoo", place: "Norra Australien",
    fact: "Didgeridoon har traditionellt spelats av flera av Australiens urfolk i norr. Med cirkulärandning kan spelaren hålla en låg ton igång länge.",
    picture: ["Didgeridoo.jpg", "Thomasgl", "Public domain"],
    recording: ["Didgeridoo_sound.ogg", "Cassa342", "CC BY-SA 4.0"],
  },
  {
    id: "sitar", name: "Sitar", place: "Indiska subkontinenten",
    fact: "Sitarn används bland annat i nordindisk klassisk musik. Resonanssträngarna klingar med när musikern knäpper på spelsträngarna.",
    picture: ["Sitar_full.jpg", "Jan Kraus", "Public domain"],
    recording: ["Sitar_clipping.ogg", "Sanath311", "CC BY-SA 3.0"],
  },
  {
    id: "tabla", name: "Tabla", place: "Indiska subkontinenten",
    fact: "Tabla består av två handtrummor med olika klang. De spelas ofta tillsammans med sitar i nordindisk klassisk musik.",
    picture: ["A_Tabla_(pair).jpg", "ShubhanTelang", "CC BY-SA 4.0"],
    recording: ["https://freesound.org/people/RHumphries/sounds/1981/", "RHumphries", "CC BY 4.0"],
  },
  {
    id: "darbuka", name: "Darbuka", place: "Mellanöstern och Nordafrika",
    fact: "Darbuka är en bägarformad handtrumma. Slag mitt på skinnet och slag nära kanten ger olika klanger.",
    picture: ["Darbuka.jpg", "Channeling", "CC BY-SA 3.0"],
    recording: ["Darbuka.ogg", "Cassa342", "CC BY-SA 4.0"],
  },
  {
    id: "erhu", name: "Erhu", place: "Kina",
    fact: "Erhu är ett kinesiskt stråkinstrument med två strängar. Stråken löper mellan strängarna.",
    picture: ["Erhu_playing.jpg", "WANGYIFAN2024", "CC0 1.0"],
    recording: ["二泉映月.ogg", "Zhang Peijian (framförande), David290 (inspelning), Abing (komposition)", "CC BY-SA 4.0"],
  },
  {
    id: "taiko", name: "Taiko", place: "Japan",
    fact: "Taiko är ett japanskt ord för trumma. I en taikogrupp kan musikerna spela olika rytmer på trummor av olika storlek.",
    picture: ["Taiko_drum.jpg", "Elijah van der Giessen", "CC BY 2.0"],
    recording: ["和太鼓の音オーディオ.ogg", "和太鼓奏者 大橋亮介のレッスン (Ryosuke Ohashi)", "CC BY 3.0"],
  },
  {
    id: "kalimba", name: "Kalimba", place: "Afrika söder om Sahara",
    fact: "På en kalimba knäpper musikern på metalltungor med tummarna. Kalimban hör till en familj av tumpianon med flera traditioner i Afrika söder om Sahara.",
    picture: ["Kalimba.jpg", "Poipoi", "CC BY-SA 3.0"],
    recording: ["Kalimba.ogg", "Worldmaster0 (engelskspråkiga Wikipedia)", "CC BY-SA 3.0"],
  },
  {
    id: "kora", name: "Kora", place: "Västafrika",
    fact: "Koran är ett västafrikanskt stränginstrument med en resonanslåda av kalebass. Den används bland annat av grioter, musiker och berättare i mandétraditionen.",
    picture: ["Kora,_tradicionalni_afrički_instrument.jpg", "IvanaMadzarevic", "CC BY-SA 4.0"],
    recording: ["https://freesound.org/people/dobroide/sounds/136576/", "dobroide", "CC BY 4.0"],
  },
  {
    id: "bandoneon", name: "Bandoneon", place: "Río de la Plata (Argentina och Uruguay)",
    prompt: "I vilken region blev instrumentet en viktig del av tangon?",
    fact: "Bandoneonen utvecklades i Europa och blev ett karakteristiskt instrument i tangon i Buenos Aires och Montevideo.",
    picture: ["Bandoneon_diatoniczny.jpg", "Wiesław Prządka muzyk", "CC BY-SA 4.0"],
    recording: ["Bandoneón.ogg", "Poniol60", "CC BY-SA 3.0"],
  },
  {
    id: "charango", name: "Charango", place: "Anderna (Sydamerika)",
    fact: "Charangon är ett litet stränginstrument från Anderna. Många charangor byggs helt i trä.",
    picture: ["Charango_instrumap.jpg", "Jo Dusepo", "CC BY-SA 4.0"],
    recording: ["Charango_-_cuerdas_al_aire.ogg", "Ferbr1", "Public domain"],
  },
  {
    id: "steelpan", name: "Steelpan (stålfat)", place: "Trinidad och Tobago (Karibien)",
    fact: "Steelpan utvecklades i Trinidad och Tobago. Spelaren slår med klubbor på de stämda fälten på stålytan för att spela olika toner.",
    picture: ["Steelpan.jpeg", "Aldric B.", "CC BY-SA 4.0"],
    recording: ["Bach_Sinfonia_12_for_steel_pan.webm", "Andy Clayton, Bach Sinfonia 12 for steel pan", "CC BY 3.0"],
  },
];

const byId = id => document.getElementById(id);
const question = byId("question");
const questionTitle = byId("question-title");
const defaultPrompt = byId("prompt").textContent;
const photo = byId("instrument-photo");
const photoError = byId("photo-error");
const instrumentName = byId("instrument-name");
const choices = byId("choices");
const feedback = byId("feedback");
const play = byId("play");
const replay = byId("replay");
const audio = byId("audio");
const audioStatus = byId("audio-status");
const next = byId("next");
const result = byId("result");
const places = [...new Set(instruments.map(instrument => instrument.place))];

let round = [];
let position = 0;
let correctCount = 0;
let streak = 0;
let bestStreak = 0;
let answered = false;
let playRequest = 0;

function shuffled(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function distractorsFor(place) {
  // Västafrika ligger också söder om Sahara, så välj högst ett av dessa alternativ.
  const overlapping = ["Västafrika", "Afrika söder om Sahara"];
  const candidates = places.filter(other => other !== place && !overlapping.includes(other));
  if (!overlapping.includes(place)) candidates.push(shuffled(overlapping)[0]);
  return shuffled(candidates).slice(0, 3);
}

function refreshScore() {
  byId("correct-count").textContent = correctCount;
  byId("streak-count").textContent = streak;
}

function resetAudio() {
  playRequest++;
  audio.pause();
  audio.removeAttribute("src");
  audio.load();
  audioStatus.textContent = "";
  play.textContent = "▶ Lyssna";
  play.disabled = false;
  replay.hidden = true;
}

function showQuestion(moveFocus) {
  const instrument = round[position];
  answered = false;
  resetAudio();
  audio.src = "media/" + instrument.id + ".mp3";
  photo.hidden = false;
  photoError.hidden = true;
  photo.alt = "Bild av instrumentet " + instrument.name;
  photo.src = "media/" + instrument.id + ".webp";
  instrumentName.textContent = instrument.name;
  byId("prompt").textContent = instrument.prompt || defaultPrompt;
  byId("progress").textContent = "Fråga " + (position + 1) + " av " + round.length;
  feedback.textContent = "";
  feedback.className = "feedback";
  next.hidden = true;
  choices.replaceChildren();

  const options = shuffled([instrument.place, ...distractorsFor(instrument.place)]);
  for (const place of options) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice";
    button.textContent = place;
    button.addEventListener("click", () => answer(place, button));
    choices.append(button);
  }
  if (moveFocus) questionTitle.focus();
}

function answer(place, selected) {
  if (answered) return;
  answered = true;
  const instrument = round[position];
  const isCorrect = place === instrument.place;
  if (isCorrect) {
    correctCount++;
    streak++;
    bestStreak = Math.max(bestStreak, streak);
  } else {
    streak = 0;
    selected.classList.add("wrong");
  }
  for (const button of choices.children) {
    button.setAttribute("aria-disabled", "true");
    if (button.textContent === instrument.place) button.classList.add("correct");
  }
  refreshScore();

  const label = document.createElement("strong");
  label.textContent = (isCorrect ? "Rätt! " : "Rätt svar är ") + instrument.place + ".";
  feedback.classList.add(isCorrect ? "correct" : "wrong");
  feedback.replaceChildren(label, document.createTextNode(instrument.fact));
  next.textContent = position + 1 === round.length ? "Visa resultat" : "Nästa fråga";
  next.hidden = false;
}

async function startAudio(fromBeginning) {
  const request = ++playRequest;
  audioStatus.textContent = "";
  play.disabled = true;
  try {
    if (fromBeginning) audio.currentTime = 0;
    await audio.play();
  } catch {
    if (request === playRequest) audioStatus.textContent = "Ljudet kunde inte spelas upp. Försök igen.";
  } finally {
    if (request === playRequest) play.disabled = false;
  }
}

function updateAudioControls() {
  play.textContent = audio.paused ? "▶ Lyssna" : "Pausa";
  replay.hidden = audio.paused && (audio.ended || !audio.currentTime);
}

function showResult() {
  resetAudio();
  question.hidden = true;
  byId("scoreboard").hidden = true;
  byId("result-score").textContent = "Du fick " + correctCount + " av " + round.length + " rätt.";
  byId("result-streak").textContent = "Flest rätt i rad under rundan: " + bestStreak + ".";
  result.hidden = false;
  byId("result-title").focus();
}

function startRound(moveFocus) {
  round = shuffled(instruments);
  position = 0;
  correctCount = 0;
  streak = 0;
  bestStreak = 0;
  result.hidden = true;
  byId("scoreboard").hidden = false;
  question.hidden = false;
  refreshScore();
  showQuestion(moveFocus);
}

function addCredit(item, credit, type) {
  const [source, author, licence] = credit;
  const original = document.createElement("a");
  original.href = source.startsWith("https://") ? source : commons(source);
  original.textContent = type;
  const [scheme, version] = licence.replace("CC ", "").split(" ");
  item.append(original, document.createTextNode(" – " + author + " ("));
  if (scheme === "Public") {
    item.append(licence);
  } else {
    const link = document.createElement("a");
    link.href = scheme === "CC0" ? "https://creativecommons.org/publicdomain/zero/1.0/" :
      "https://creativecommons.org/licenses/" + scheme.toLowerCase() + "/" + version + "/";
    link.textContent = licence;
    item.append(link);
  }
  item.append(")");
}

for (const instrument of instruments) {
  const item = document.createElement("li");
  item.append(instrument.name + " · ");
  addCredit(item, instrument.picture, "Bild");
  item.append(" · ");
  addCredit(item, instrument.recording, "Ljud");
  byId("credits").append(item);
}

photo.addEventListener("error", () => {
  photo.hidden = true;
  photoError.hidden = false;
});
play.addEventListener("click", () => {
  if (audio.paused) startAudio(audio.ended);
  else audio.pause();
});
replay.addEventListener("click", () => startAudio(true));
for (const event of ["playing", "pause", "ended"]) {
  audio.addEventListener(event, updateAudioControls);
}
next.addEventListener("click", () => {
  if (!answered) return;
  position++;
  if (position === round.length) showResult();
  else showQuestion(true);
});
byId("restart").addEventListener("click", () => startRound(true));
startRound(false);
