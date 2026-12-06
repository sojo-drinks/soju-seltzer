// Age gate: remembered on this device only (localStorage), no tracking.
const gate = document.getElementById("gate");
if (localStorage.getItem("sojo-18") === "yes") gate.hidden = true;
document.getElementById("gate-yes").addEventListener("click", () => {
  localStorage.setItem("sojo-18", "yes");
  gate.hidden = true;
});
document.getElementById("gate-no").addEventListener("click", () => {
  document.getElementById("gate-msg").textContent = "come back when you're 18. nix18.";
});

// Aura quiz
const results = {
  peach: "your aura is peach. soft evening, good people. 복숭아.",
  grape: "your aura is green grape. crisp, juicy, ice cold. 청포도.",
  yuzu: "your aura is yuzu & lime. golden hour crew. 유자 & 라임.",
};
const out = document.getElementById("quiz-result");
document.querySelectorAll("[data-aura]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-aura]").forEach((b) => b.setAttribute("aria-pressed", "false"));
    btn.setAttribute("aria-pressed", "true");
    out.textContent = results[btn.dataset.aura];
  });
});
