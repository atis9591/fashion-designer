// Smooth scroll + szekcióváltás (ha egyoldalas módot használsz)

document.querySelectorAll("a[href^='#']").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const cel = document.querySelector(link.getAttribute("href"));
    if (cel) {
      cel.scrollIntoView({ behavior: "smooth" });
    }
  });
});
