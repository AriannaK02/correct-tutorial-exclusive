let isModalOpen = false;
let contrastToggle = false;
const scaleFactor = 1 / 20;

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    contrastToggle = true;
    document.body.classList.add("dark-theme");
  }
  updateThemeToggle();
});

function updateThemeToggle() {
  const themeToggle = document.querySelector("#theme-toggle");
  if (!themeToggle) return;

  const icon = themeToggle.querySelector("i");
  const text = themeToggle.querySelector(".theme-toggle__text");
  themeToggle.setAttribute("aria-pressed", String(contrastToggle));
  themeToggle.setAttribute(
    "aria-label",
    contrastToggle ? "Switch to light mode" : "Switch to dark mode"
  );
  icon.textContent = contrastToggle ? "☀" : "◐";
  text.textContent = contrastToggle ? "Light mode" : "Dark mode";
}

function moveBackground(event) {
  const shapes = document.querySelectorAll(".shape");
  const x = event.clientX * scaleFactor;
  const y = event.clientY * scaleFactor;

  for (let i = 0; i < shapes.length; ++i) {
    const isOdd = i % 2 !== 0;
    const boolInt = isOdd ? -1 : 1;
    // Added rotate after tutorial
    shapes[i].style.transform = `translate(${x * boolInt}px, ${y * boolInt}px) rotate(${x * boolInt * 10}deg)`
  }
}

function toggleContrast() {
  contrastToggle = !contrastToggle;
  if (contrastToggle) {
    document.body.classList.add("dark-theme");
    localStorage.setItem("theme", "dark");
  }
  else {
    document.body.classList.remove("dark-theme");
    localStorage.setItem("theme", "light");
  }
  updateThemeToggle();
}

function contact(event) {
  event.preventDefault();
  const loading = document.querySelector(".modal__overlay--loading");
  const success = document.querySelector(".modal__overlay--success");
  loading.classList += " modal__overlay--visible";
  emailjs
    .sendForm(
      "service_80ih0if",
      "template_d9refyl",
      event.target,
      "user_K1PoFs8pB2YVWStDxrUls"
    )
    .then(() => {
      loading.classList.remove("modal__overlay--visible");
      success.classList += " modal__overlay--visible";
    })
    .catch(() => {
      loading.classList.remove("modal__overlay--visible");
      alert(
        "The email service is temporarily unavailable. Please contact me directly on email@email.com"
      );
    });
}

function toggleModal() {
  if (isModalOpen) {
    isModalOpen = false;
    return document.body.classList.remove("modal--open");
  }
  isModalOpen = true;
  document.body.classList += " modal--open";
}
