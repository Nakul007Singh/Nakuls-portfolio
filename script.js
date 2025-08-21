// script.js

// Typing Effect
const typedText = document.getElementById("typed-text");
const textArray = ["Frontend Developer", "Web Designer", "Programmer"];
let arrayIndex = 0;
let charIndex = 0;

function typeEffect() {
  if (charIndex < textArray[arrayIndex].length) {
    typedText.textContent += textArray[arrayIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 120);
  } else {
    setTimeout(eraseEffect, 1500);
  }
}

function eraseEffect() {
  if (charIndex > 0) {
    typedText.textContent = textArray[arrayIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseEffect, 80);
  } else {
    arrayIndex++;
    if (arrayIndex >= textArray.length) arrayIndex = 0;
    setTimeout(typeEffect, 300);
  }
}

document.addEventListener("DOMContentLoaded", function () {
  if (textArray.length) setTimeout(typeEffect, 500);
});

// Scroll Reveal for Sections
const reveals = document.querySelectorAll(".reveal");
function revealOnScroll() {
  const windowHeight = window.innerHeight;
  reveals.forEach((reveal) => {
    const revealTop = reveal.getBoundingClientRect().top;
    if (revealTop < windowHeight - 100) {
      reveal.classList.add("active");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);
// Animate Progress Bars on scroll
const progressBars = document.querySelectorAll(".progress-bar");

function fillProgressBars() {
  const windowHeight = window.innerHeight;
  progressBars.forEach((bar) => {
    const barTop = bar.getBoundingClientRect().top;
    if (barTop < windowHeight - 100 && bar.style.width === "") {
      const value = bar.getAttribute("style").match(/--percent:(\d+%)/);
      if (value) {
        bar.style.width = value[1];
      }
    }
  });
}
window.addEventListener("scroll", fillProgressBars);


// Timeline Scroll Animation
const timelineItems = document.querySelectorAll(".timeline-item");
function animateTimeline() {
  const windowHeight = window.innerHeight;
  timelineItems.forEach((item) => {
    const itemTop = item.getBoundingClientRect().top;
    if (itemTop < windowHeight - 100) {
      item.classList.add("show");
    }
  });
}
window.addEventListener("scroll", animateTimeline);
animateTimeline();

// Trigger once on load
revealOnScroll();
animateTimeline();