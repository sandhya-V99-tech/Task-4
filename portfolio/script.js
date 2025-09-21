// Typing effect with AI-style sentences
const texts = [
  "Frontend Developer",
  "Exploring Full-Stack",
  "Building Smart Web Apps",
  "Tech Enthusiast"
];
let count = 0, index = 0;
const typingElement = document.querySelector(".typing");

function typeEffect() {
  if (index < texts[count].length) {
    typingElement.textContent += texts[count][index];
    index++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(eraseEffect, 1500);
  }
}
function eraseEffect() {
  if (index > 0) {
    typingElement.textContent = texts[count].substring(0, index - 1);
    index--;
    setTimeout(eraseEffect, 50);
  } else {
    count = (count + 1) % texts.length;
    setTimeout(typeEffect, 500);
  }
}
typeEffect();

// Contact form demo
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("✅ Thanks for your message, Sandhya will get back to you soon!");
  e.target.reset();
});
