(() => {
  const $ = (id) => document.getElementById(id);
  const config = window.BIRTHDAY_CONFIG;
  const welcome = $("welcome");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  $("openGift").addEventListener("click", () => {
    welcome.classList.add("dismissed");
    document.body.classList.remove("is-locked");
    document.dispatchEvent(new Event("birthday:opened"));
    window.setTimeout(() => welcome.hidden = true, 1000);
    // Start music only after this explicit user interaction.
    document.dispatchEvent(new Event("birthday:music-request"));
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: .12});
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  const letterButton = $("openLetter");
  const paper = $("letterPaper");
  const typed = $("typedLetter");
  let typingTimer;
  letterButton.addEventListener("click", () => {
    letterButton.classList.add("opened");
    letterButton.querySelector("strong").textContent = "A letter, just for you";
    paper.hidden = false;
    if (typingTimer) return;
    const message = config.letter;
    const formatLetter = (value) => value
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      // One controlled paragraph break; avoid doubling every newline into huge gaps.
      .replace(/\n\s*\n/g, "<br><br>")
      .replace(/\n/g, "<br>");
    if (reducedMotion) { typed.innerHTML = "<strong>" + formatLetter(message) + "</strong>"; return; }
    let i = 0;
    typingTimer = window.setInterval(() => {
      typed.innerHTML = "<strong>" + formatLetter(message.slice(0, ++i)) + "</strong>";
      if (i >= message.length) window.clearInterval(typingTimer);
    }, 24);
  });

  $("celebrate").addEventListener("click", () => document.dispatchEvent(new Event("birthday:celebrate")));
})();
