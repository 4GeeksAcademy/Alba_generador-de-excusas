import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

let who = ['El perro', 'Mi abuela', 'El cartero', 'Mi pájaro'];
let action = ['se comió', 'orinó', 'aplastó', 'rompió'];
let what = ['mi tarea', 'mi teléfono', 'el carro'];
let when = ['antes de la clase', 'cuando estaba durmiendo', 'mientras hacía ejercicio', 'durante mi almuerzo', 'mientras estaba rezando'];

function getRandomNumber(min,max) {
  return Math.floor(Math.random()*(max-min)+min);
}

function getRandom(anyArray) {
  let max = anyArray.length; 
  let min = 0;
  let random = getRandomNumber(min, max);
  return anyArray[random];
}


window.onload = function() {
  document.querySelector('#excuse').innerHTML =
    getRandom(who) + " " + getRandom(action) + " " + getRandom(what) + " " + getRandom(when);
};