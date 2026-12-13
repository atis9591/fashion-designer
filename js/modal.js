// Subscribe modal behavior

const feliratkozasGomb = document.getElementById("feliratkozasGomb");
const modal = document.getElementById("feliratkozasModal");
const modalBezar = document.getElementById("modalBezar");
const modalForm = document.getElementById("feliratkozasForm");

if (feliratkozasGomb && modal) {
  feliratkozasGomb.addEventListener("click", () => {
    modal.style.display = "flex";
  });
}

if (modalBezar && modal) {
  modalBezar.addEventListener("click", () => {
    modal.style.display = "none";
  });
}

if (modal) {
  modal.addEventListener("click", e => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
}

if (modalForm && modal) {
  modalForm.addEventListener("submit", e => {
    e.preventDefault();
    alert("Thank you for subscribing!");
    modal.style.display = "none";
    modalForm.reset();
  });
}