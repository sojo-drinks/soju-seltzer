// Age gate: remembered on this device only (localStorage), no tracking.
// Storage can be blocked (private mode, in-app browsers): never let that break the page.
const remember = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* not remembered, still works */ } },
};
const gate = document.getElementById("gate");
if (remember.get("sojo-18") === "yes") gate.hidden = true;
document.getElementById("gate-yes").addEventListener("click", () => {
  remember.set("sojo-18", "yes");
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

// Waitlist form -> /api/waitlist (Cloudflare Pages function)
const form = document.getElementById("waitlist-form");
const msg = document.getElementById("form-msg");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = new FormData(form);
  const body = {
    email: f.get("email"),
    flavour: f.get("flavour"),
    website: f.get("website"),
    adult: f.get("adult") === "on",
    consent: f.get("consent") === "on",
  };
  if (!body.adult || !body.consent) {
    msg.textContent = "tick both boxes first.";
    return;
  }
  const btn = form.querySelector("button");
  btn.disabled = true;
  msg.textContent = "one sec…";
  try {
    const res = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    const out = await res.json().catch(() => ({}));
    if (out.ok) {
      msg.textContent = out.already ? "you're already on the list. see you in may." : "you're in. see you in may. 건배!";
      form.reset();
    } else {
      msg.textContent = (out.error || "something went wrong. try again.").toLowerCase();
    }
  } catch {
    msg.textContent = "no connection. try again.";
  } finally {
    btn.disabled = false;
  }
});

// Teaser film: plays silently while on screen. With reduced motion (or if the
// browser blocks autoplay) it keeps its controls and waits for a tap.
const film = document.querySelector(".film-video");
if (film && !matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  film.controls = false;
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) film.play().catch(() => { film.controls = true; });
    else film.pause();
  }, { threshold: 0.4 }).observe(film);
}
