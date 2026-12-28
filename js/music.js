(() => {
  const audio = document.getElementById("birthdayMusic");
  const button = document.getElementById("musicToggle");
  const label = document.getElementById("musicLabel");
  audio.volume = 0.32;
  function update(){
    const playing = !audio.paused;
    button.classList.toggle("playing",playing);
    button.setAttribute("aria-pressed",String(playing));
    button.setAttribute("aria-label",playing?"Pause background music":"Play background music");
    label.textContent = playing?"Pause music":"Play music";
  }
  async function play(){
    try{await audio.play();}catch(error){update();}
  }
  button.addEventListener("click",()=>audio.paused?play():audio.pause());
  audio.addEventListener("play",update);audio.addEventListener("pause",update);
  document.addEventListener("birthday:music-request",play);
  update();
})();
