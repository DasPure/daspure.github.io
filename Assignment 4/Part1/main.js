// Complete variable definitions and random functions

const customName = document.getElementById("custom-name");
const generateBtn = document.querySelector(".generate");
const story = document.querySelector(".story");

function randomValueFromArray(array) {
  const random = Math.floor(Math.random() * array.length);
  return array[random];
}

const characters = ["Willy the Goblin", "Big Daddy", "Father Christmas"];
const places = ["the soup kitchen", "Disneyland", "the White House"];
const events = [
  "spontaneously combusted",
  "melted into a puddle on the sidewalk",
  "turned into a slug and slithered away",
];

function returnRandomStoryString() {
  const character = randomValueFromArray(characters);
  const place = randomValueFromArray(places);
  const event = randomValueFromArray(events);
  return `It was 94 Fahrenheit outside, so ${character} went for a walk. When they got to ${place}, they stared in horror for a few moments, then ${event}. Bob saw the whole thing, but was not surprised — ${character} weighs 300 pounds, and it was a hot day.`;
}

function generateStory() {
  let newStory = returnRandomStoryString();

  if (document.getElementById("uk").checked) {
    const weight = Math.round(300 / 14) + " stone";
    const temperature = Math.round((94 - 32) * 5 / 9) + " Celsius";
    newStory = newStory.replace("300 pounds", weight).replace("94 Fahrenheit", temperature);
  }

  const name = customName.value.trim();
  if (name) {
    newStory = newStory.replace("Bob", () => name);
  }

  story.textContent = newStory;
  story.style.visibility = "visible";
}

generateBtn.addEventListener("click", generateStory);
