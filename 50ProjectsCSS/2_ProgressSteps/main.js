const circles = document.querySelectorAll(".circle");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

let currentActive = 1;

const update = () => {
  circles.forEach((e, i) => {
    if (i < currentActive) {
      e.classList.add("active");
    } else {
      e.classList.remove("active");
    }
  });
  const progressBar = document.querySelector(".progressBar");

  progressBar.style.width = `${(currentActive - 1) * 25}%`;


  if (currentActive === 1) {
    prev.disabled = true;
  } else if (currentActive === circles.length) {
    next.disabled = true;
  } else {
    prev.disabled = false;
    next.disabled = false;
  }
};

prev.addEventListener("click", () => {
  if (currentActive > 1) {
    currentActive--;
    update();
  }
});

next.addEventListener("click", () => {
  if (currentActive < circles.length) {
    currentActive++;
    update();
  }
});
