const words = [
    '"Website Developer"',
    '"Graphic Designer"',
    '"Video Editor"',
    "I have the ability to solve any of your problems with ease."
];

let wordIndex = 0;
let charIndex = 0;
let element = document.getElementById("element");

function typeEffect() {

    if (charIndex < words[wordIndex].length) {
        element.textContent += words[wordIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100);
    }
    else {
        setTimeout(eraseEffect, 1500);
    }

}

function eraseEffect() {

    if (charIndex > 0) {
        element.textContent = words[wordIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseEffect, 50);
    }
    else {
        wordIndex++;
        if (wordIndex >= words.length) {
            wordIndex = 0;
        }
        setTimeout(typeEffect, 200);
    }

}

typeEffect();



const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
menu.classList.toggle("active");
});