const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("active");
});

var typed = new Typed('#element', {
  strings: ['SEO Expert', 'Blogger', 'Web Developer'],
  typeSpeed: 50,
});

const progressBars = document.querySelectorAll(".progress");
const counters = document.querySelectorAll(".count");

progressBars.forEach((bar, index) => {
  const target = +bar.getAttribute("data-progress");
  let width = 0;
  const counter = counters[index];

  const updateBar = setInterval(() => {
    if (width >= target) {
      clearInterval(updateBar);
    } else {
      width++;
      bar.style.width = width + "%";
      counter.textContent = width + "%";
    }
  }, 20);
});

// Animate Circular Progress
const circles = document.querySelectorAll(".circle");

circles.forEach((circle) => {
  const percent = +circle.getAttribute("data-percent");
  const number = circle.querySelector(".number h3");
  const progressRing = circle.querySelector(".progress-ring");
  const circumference = 440;
  const offset = circumference - (circumference * percent) / 100;

  let current = 0;
  const animate = setInterval(() => {
    if (current >= percent) {
      clearInterval(animate);
    } else {
      current++;
      number.innerHTML = current + "<span>%</span>";
      progressRing.style.strokeDashoffset =
        circumference - (circumference * current) / 100;
    }
  }, 20);
});


document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Your message has been sent successfully!");
  this.reset();
});