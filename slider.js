const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

let indice = 0;
let intervalo;

function mostrarSlide(numero) {

    slides.forEach((slide) => {
        slide.classList.remove("active");
    });

    dots.forEach((dot) => {
        dot.classList.remove("active");
    });

    slides[numero].classList.add("active");
    dots[numero].classList.add("active");

    indice = numero;

}

function siguienteSlide() {

    indice++;

    if (indice >= slides.length) {
        indice = 0;
    }

    mostrarSlide(indice);

}

function anteriorSlide() {

    indice--;

    if (indice < 0) {
        indice = slides.length - 1;
    }

    mostrarSlide(indice);

}

function iniciarCarrusel() {

    intervalo = setInterval(siguienteSlide, 3000);

}

function reiniciarCarrusel() {

    clearInterval(intervalo);

    iniciarCarrusel();

}

if (next) {

    next.addEventListener("click", () => {

        siguienteSlide();

        reiniciarCarrusel();

    });

}

if (prev) {

    prev.addEventListener("click", () => {

        anteriorSlide();

        reiniciarCarrusel();

    });

}

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        mostrarSlide(index);

        reiniciarCarrusel();

    });

});

document.addEventListener("DOMContentLoaded", () => {

    mostrarSlide(0);

    iniciarCarrusel();

});