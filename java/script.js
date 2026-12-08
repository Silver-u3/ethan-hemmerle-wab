const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");
const bouton = document.querySelector('#theme')
bouton.addEventListener("click", () => document.body.classList.toggle("light"))
burger.addEventListener("click", () => document.querySelector("#menu").classList.toggle("ouverte"));