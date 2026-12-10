const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");
const bouton = document.querySelector('#theme')
bouton.addEventListener("click", () => document.body.classList.toggle("light"))
burger.addEventListener("click", () => document.querySelector("#menu").classList.toggle("ouverte"));

const images = ["img/canard1.png", "img/canard2.png", "img/canard3.png", "img/canard4.png", "img/canard5.png", "img/canard6.png"];
const descriptions = ["Basique", "Monochrome", "Reverse", "Coda", "Coda Monochrome", "Coda reverse"];
const photo = document.querySelector("#photo");
const suivant = document.querySelector("#suivant");
const precedent = document.querySelector("#precedent");
let index = 0;

function afficherImage() {
  photo.src = images[index];
  photo.alt = descriptions[index];
}

suivant.addEventListener("click", () => {
  index++;
  if (index >= images.length) { index = 0; }
  afficherImage();
});
precedent.addEventListener("click", () => {
  index--;
  if (index < 0) { index = images.length - 1; }
  afficherImage();
});