const panels = document.querySelectorAll(".panel");

// for (const panel in panels) {
//     panel.addEventListener('click', ()=>{

//         removeActive();
//         panel.classList.add('active')

//     })
// }

// REPASAR FOR IN, FOR OF, FOREACH


panels.forEach((panel) => {
  panel.addEventListener("click", () => {
    removeActive();
    panel.classList.add("active");
  });
});

function removeActive() {
  panels.forEach((panel) => {
    panel.classList.remove("active");
  });
}
