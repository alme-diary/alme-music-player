/* ========================================
   ALME'S MUSIC PLAYER
   Funcionamiento del reproductor
   ======================================== */

const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const songTitle = document.getElementById("song-title");
const artist = document.getElementById("artist");

const playButton = document.getElementById("play");
const previousButton = document.getElementById("previous");
const nextButton = document.getElementById("next");

const progressBar = document.querySelector(".progress-bar");
const progress = document.getElementById("progress");

const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

let currentSong = 0;


/* ========================================
   CARGAR UNA CANCIÓN
   ======================================== */

function loadSong(index) {

  const song = songs[index];

  songTitle.textContent = song.title;
  artist.textContent = song.artist;

  cover.src = song.cover;
  audio.src = song.file;

  progress.style.width = "0%";

  currentTime.textContent = "0:00";
  duration.textContent = "0:00";
}


/* ========================================
   REPRODUCIR / PAUSAR
   ======================================== */

function togglePlay() {

  if (audio.paused) {
    audio.play();
    playButton.textContent = "⏸";
  } else {
    audio.pause();
    playButton.textContent = "▶";
  }

}


/* ========================================
   ACTUALIZAR EL TIEMPO
   ======================================== */

audio.addEventListener("timeupdate", function() {

  if (!audio.duration) return;

  const percentage =
    (audio.currentTime / audio.duration) * 100;

  progress.style.width = percentage + "%";

  currentTime.textContent =
    formatTime(audio.currentTime);

  duration.textContent =
    formatTime(audio.duration);

});


/* ========================================
   FORMATO DEL TIEMPO
   ======================================== */

function formatTime(seconds) {

  if (isNaN(seconds)) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);

  const remainingSeconds =
    Math.floor(seconds % 60)
      .toString()
      .padStart(2, "0");

  return `${minutes}:${remainingSeconds}`;
}


/* ========================================
   SIGUIENTE CANCIÓN
   ======================================== */

function nextSong() {

  currentSong++;

  if (currentSong >= songs.length) {
    currentSong = 0;
  }

  loadSong(currentSong);

  audio.play();

  playButton.textContent = "⏸";
}


/* ========================================
   CANCIÓN ANTERIOR
   ======================================== */

function previousSong() {

  currentSong--;

  if (currentSong < 0) {
    currentSong = songs.length - 1;
  }

  loadSong(currentSong);

  audio.play();

  playButton.textContent = "⏸";
}


/* ========================================
   HACER CLIC EN LA BARRA
   ======================================== */

progressBar.addEventListener("click", function(event) {

  if (!audio.duration) return;

  const width =
    progressBar.clientWidth;

  const clickPosition =
    event.offsetX;

  audio.currentTime =
    (clickPosition / width) * audio.duration;

});


/* ========================================
   CUANDO TERMINA UNA CANCIÓN
   ======================================== */

audio.addEventListener("ended", function() {

  nextSong();

});


/* ========================================
   BOTONES
   ======================================== */

playButton.addEventListener("click", togglePlay);

nextButton.addEventListener("click", nextSong);

previousButton.addEventListener("click", previousSong);


/* ========================================
   INICIAR REPRODUCTOR
   ======================================== */

loadSong(currentSong);
