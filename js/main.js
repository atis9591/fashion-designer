// Page animations + fade-in + interactions

document.addEventListener("DOMContentLoaded", () => {
  const elemek = document.querySelectorAll(".fade-in");

  elemek.forEach(elem => {
    setTimeout(() => {
      elem.classList.add("aktiv");
    }, 200);
  });
});

// Card hover animation
document.querySelectorAll(".kartya").forEach(kartya => {
  kartya.addEventListener("mouseenter", () => {
    kartya.style.transform = "translateY(-4px)";
  });
  kartya.addEventListener("mouseleave", () => {
    kartya.style.transform = "translateY(0)";
  });
});