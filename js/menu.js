// Menu behavior + dropdown + navigation

document.querySelectorAll(".menu-gomb[data-target]").forEach(gomb => {
  gomb.addEventListener("click", e => {
    e.preventDefault();
    const cel = gomb.getAttribute("data-target");
    if (cel) {
      window.location.href = `pages/${cel}.html`;
    }
  });
});

// Dropdown works on hover on mobile too
document.querySelectorAll(".dropdown").forEach(drop => {
  drop.addEventListener("click", () => {
    drop.classList.toggle("nyitva");
  });
});