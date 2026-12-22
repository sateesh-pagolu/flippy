// Change a card's word or picture here.
const CARDS = [
  { letter: "A", name: "Apple", image: "🍎" },
  { letter: "B", name: "Ball", image: "⚽" },
  { letter: "C", name: "Cat", image: "🐱" },
  { letter: "D", name: "Dog", image: "🐶" },
  { letter: "E", name: "Elephant", image: "🐘" },
  { letter: "F", name: "Fish", image: "🐟" },
  { letter: "G", name: "Grapes", image: "🍇" },
  { letter: "H", name: "House", image: "🏠" },
  { letter: "I", name: "Ice cream", image: "🍦" },
  { letter: "J", name: "Juice", image: "🧃" },
  { letter: "K", name: "Kite", image: "🪁" },
  { letter: "L", name: "Lion", image: "🦁" },
  { letter: "M", name: "Monkey", image: "🐵" },
  { letter: "N", name: "Nose", image: "👃" },
  { letter: "O", name: "Octopus", image: "🐙" },
  { letter: "P", name: "Penguin", image: "🐧" },
  { letter: "Q", name: "Queen", image: "👸" },
  { letter: "R", name: "Rainbow", image: "🌈" },
  { letter: "S", name: "Sun", image: "🌞" },
  { letter: "T", name: "Tiger", image: "🐯" },
  { letter: "U", name: "Umbrella", image: "☔" },
  { letter: "V", name: "Violin", image: "🎻" },
  { letter: "W", name: "Whale", image: "🐳" },
  { letter: "X", name: "X-ray", image: "🩻" },
  { letter: "Y", name: "Yo-yo", image: "🪀" },
  { letter: "Z", name: "Zebra", image: "🦓" },
];

const COLORS = ["#d62839", "#b75300", "#2b7a3d", "#1769aa", "#7b3fa0", "#c2256e"];

const grid = document.getElementById("grid");
const soundButton = document.getElementById("sound");
const canSpeak = "speechSynthesis" in window;
let soundOn = true;

function stopSpeaking() {
  if (canSpeak) speechSynthesis.cancel();
}

function speak({ letter, name }) {
  if (!canSpeak || !soundOn) return;
  stopSpeaking();
  const speech = new SpeechSynthesisUtterance(`${letter} for ${name}`);
  speech.lang = "en-US";
  speech.rate = 0.6;
  speechSynthesis.speak(speech);
}

function setFlipped(element, data, flipped) {
  element.classList.toggle("flipped", flipped);
  element.setAttribute(
    "aria-label",
    flipped ? `${data.letter} for ${data.name}` : `Letter ${data.letter}`
  );
}

function makeSpan(className, text = "") {
  const span = document.createElement("span");
  span.className = className;
  span.textContent = text;
  return span;
}

const cards = CARDS.map((data, index) => {
  const element = document.createElement("button");
  element.type = "button";
  element.className = "card";
  element.style.setProperty("--color", COLORS[index % COLORS.length]);

  const back = makeSpan("face back");
  back.append(makeSpan("picture", data.image), makeSpan("name", data.name));
  const inner = makeSpan("inner");
  inner.append(makeSpan("face front", data.letter), back);
  element.append(inner);

  setFlipped(element, data, false);
  element.addEventListener("click", () => {
    const flipped = !element.classList.contains("flipped");
    setFlipped(element, data, flipped);
    if (flipped) speak(data);
    else stopSpeaking();
  });
  return { element, data };
});

function flipAllBack() {
  stopSpeaking();
  cards.forEach(({ element, data }) => setFlipped(element, data, false));
}

function showCards(list) {
  flipAllBack();
  grid.replaceChildren(...list.map(({ element }) => element));
}

function shuffled(list) {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

document.getElementById("shuffle").addEventListener("click", () => showCards(shuffled(cards)));
document.getElementById("order").addEventListener("click", () => showCards(cards));
document.getElementById("reset").addEventListener("click", flipAllBack);

soundButton.hidden = !canSpeak;
soundButton.addEventListener("click", () => {
  soundOn = !soundOn;
  soundButton.textContent = `Sound: ${soundOn ? "on" : "off"}`;
  if (!soundOn) stopSpeaking();
});

showCards(cards);
