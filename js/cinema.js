(() => {
  const video = document.getElementById('birthdayFilm');
  const backgroundMusic = document.getElementById('birthdayMusic');
  const watchButton = document.getElementById('watchFilm');
  const playHereButton = document.getElementById('playFilmHere');
  const section = document.getElementById('birthday-film');
  const status = document.getElementById('videoStatus');
  const durationLabel = document.getElementById('filmDuration');
  const hint = document.getElementById('videoPlayHint');
  if (!video || !backgroundMusic || !watchButton || !section) return;

  let resumeBackgroundMusic = false;
  let videoOwnsAudio = false;
  video.loop = false;
  video.removeAttribute('loop');
  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return '';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  video.addEventListener('loadedmetadata', () => {
    durationLabel.textContent = `${formatTime(video.duration)} · one complete film`;
  });

  async function startFilm() {
    // Remember the website-music state only once; the film's own audio is the only
    // soundtrack allowed while the MP4 is playing.
    if (!videoOwnsAudio) {
      resumeBackgroundMusic = !backgroundMusic.paused;
      videoOwnsAudio = true;
    }
    backgroundMusic.pause();
    video.muted = false;
    video.volume = 1;
    if (video.ended || video.currentTime >= video.duration) video.currentTime = 0;
    status.textContent = 'Now playing — enjoy the complete memory film with its original audio. ♡';
    hint.classList.add('is-hidden');
    try {
      await video.play();
    } catch (error) {
      status.textContent = 'Tap the play control on the video to start the film. The website music is paused so the two audio tracks will not overlap.';
    }
  }

  function goToFilm() {
    // Start playback directly inside the click gesture so browsers do not block it.
    // Scrolling is independent: the same embedded player remains on this page.
    const playback = startFilm();
    section.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return playback;
  }

  watchButton.addEventListener('click', goToFilm);
  if (playHereButton) playHereButton.addEventListener('click', startFilm);

  video.addEventListener('play', () => {
    if (!videoOwnsAudio) {
      resumeBackgroundMusic = !backgroundMusic.paused;
      videoOwnsAudio = true;
    }
    backgroundMusic.pause();
    status.textContent = 'Now playing — all memories and the film soundtrack are playing together. ♡';
    hint.classList.add('is-hidden');
  });

  function releaseFilmAudio(message) {
    if (!videoOwnsAudio) return;
    videoOwnsAudio = false;
    if (message) status.textContent = message;
    // Resume the website track only if it was already playing before the film.
    if (resumeBackgroundMusic) {
      backgroundMusic.play().catch(() => {});
    }
    resumeBackgroundMusic = false;
    if (video.paused || video.ended) hint.classList.remove('is-hidden');
  }

  video.addEventListener('pause', () => {
    if (!video.ended) releaseFilmAudio('The film is paused. Press play to continue from where you stopped.');
  });
  video.addEventListener('ended', () => {
    releaseFilmAudio('The complete birthday memory film has finished. Every moment, from beginning to end. ♡');
    video.currentTime = 0;
  });
  video.addEventListener('error', () => {
    status.textContent = 'The video could not load. Please check that video/memory-film.mp4 is uploaded in the same folder structure.';
  });
})();
