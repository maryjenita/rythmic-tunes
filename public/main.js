const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const title = document.getElementById('title');
const progress = document.getElementById('progress');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const disk = document.getElementById('disk');


let songs = [];
let songIndex = 0;

// Fetch songs from server
fetch('/songs')
  .then(res => res.json())
  .then(data => {
    songs = data;
    if(songs.length > 0) loadSong(0);
  })
  .catch(err => console.error('Error fetching songs:', err));

// Load song by index
function loadSong(index) {
  songIndex = index;
  const song = songs[songIndex];
  title.textContent = song.title;
  audio.src = song.src;
  playSong();
}

// Play / Pause functions
function playSong() {
  audio.play();
  playBtn.textContent = '⏸️';
}

function pauseSong() {
  audio.pause();
  playBtn.textContent = '▶️';
}

// Play / Pause toggle
playBtn.addEventListener('click', () => audio.paused ? playSong() : pauseSong());

// Next / Previous buttons
nextBtn.addEventListener('click', () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songIndex);
});

prevBtn.addEventListener('click', () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songIndex);
});

// Format seconds to mm:ss
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' + secs : secs}`;
}

// When metadata loads, show total duration
audio.addEventListener('loadedmetadata', () => {
  durationEl.textContent = formatTime(audio.duration);
});

// Update progress and current time while playing
audio.addEventListener('timeupdate', () => {
  if (!audio.duration) return;
  const progressPercent = (audio.currentTime / audio.duration) * 100;
  progressBar.style.width = progressPercent + '%';
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

// Click on progress bar to seek
progress.addEventListener('click', e => {
  const width = progress.clientWidth;
  const clickX = e.offsetX;
  audio.currentTime = (clickX / width) * audio.duration;
});

// Auto-play next song when current ends
audio.addEventListener('ended', () => {
  nextBtn.click();
});
