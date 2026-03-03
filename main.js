// Counter exempel
const counterStorage = localStorage.getItem("counter");
let counter = 0;
if (counterStorage !== null) {
  counter = Number.parseInt(counterStorage);
}

const counterDisplay = document.getElementById("counter-display");
const counterBtn = document.getElementById("counter-btn");

counterDisplay.textContent = counter;

counterBtn.addEventListener("click", () => {
  counter++;
  counterDisplay.textContent = counter;

  localStorage.setItem("counter", counter);
});

// Theme exempel
const themeToggleBtn = document.getElementById("toggle-theme-btn");

let theme = localStorage.getItem("theme") ?? "light";
document.body.classList.add(theme);

themeToggleBtn.addEventListener("click", () => {
  document.body.classList.remove(theme);
  if (theme === "light") {
    theme = "dark";
  } else {
    theme = "light";
  }

  document.body.classList.add(theme);
  localStorage.setItem("theme", theme);
});
