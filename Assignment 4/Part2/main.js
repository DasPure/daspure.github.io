const displayedImage = document.querySelector(".displayed-img");
const thumbBar = document.querySelector(".thumb-bar");

const btn = document.querySelector("button");
const overlay = document.querySelector(".overlay");

const baseURL = "./Images/";
const images = [
  { filename: "pic1.jpg", alt: "Closeup of a human eye" },
  { filename: "pic2.jpg", alt: "Rock that looks like a wave" },
  { filename: "pic3.jpg", alt: "Purple and white pansies" },
  { filename: "pic4.jpg", alt: "Section of wall from a pharaoh's tomb" },
  { filename: "pic5.jpg", alt: "Large moth on a leaf" },
];

function updateDisplayedImage(event) {
  displayedImage.src = event.currentTarget.src;
  displayedImage.alt = event.currentTarget.alt;
}

for (const image of images) {
  const thumbnail = document.createElement("img");
  thumbnail.src = baseURL + image.filename;
  thumbnail.alt = image.alt;
  thumbnail.tabIndex = 0;
  thumbBar.appendChild(thumbnail);
  thumbnail.addEventListener("click", updateDisplayedImage);
  thumbnail.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      updateDisplayedImage(event);
    }
  });
}

btn.addEventListener("click", () => {
  if (btn.classList.contains("dark")) {
    btn.textContent = "Lighten";
    overlay.style.backgroundColor = "rgb(0 0 0 / 0.5)";
  } else {
    btn.textContent = "Darken";
    overlay.style.backgroundColor = "transparent";
  }
  btn.classList.toggle("dark");
}); 
