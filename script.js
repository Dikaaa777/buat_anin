
const screens = document.querySelectorAll('.screen');

const music = document.getElementById('bgMusic');
const video = document.getElementById('memoryVideo');

const musicControl = document.getElementById('musicControl');
const musicText = document.getElementById('musicText');
const musicIcon = document.getElementById('musicIcon');

const particles = document.getElementById('particles');

// AUDIO SETTINGS
const NORMAL_VOLUME = 0.35;
const VIDEO_BACKGROUND_VOLUME = 0.12;

let musicPlaying = false;
let musicMuted = false;

// INITIAL MUSIC
music.volume = NORMAL_VOLUME;

// Browser akan mencoba autoplay saat halaman dibuka.
// Browser mungkin memblokir audio bersuara sampai ada interaksi.
window.addEventListener('load', async () => {
  try {
    await music.play();
    musicPlaying = true;
  } catch (error) {
    musicPlaying = false;
    console.log('Autoplay diblokir browser. Menunggu interaksi.');
  }

  updateMusicButton();
});

// UPDATE MUSIC BUTTON
function updateMusicButton() {
  if (musicMuted) {
    musicIcon.textContent = '♪';
    musicText.textContent = 'Muted';
  } else if (musicPlaying) {
    musicIcon.textContent = '♫';
    musicText.textContent = 'Music on';
  } else {
    musicIcon.textContent = '♪';
    musicText.textContent = 'Music off';
  }
}

// PLAY BACKGROUND MUSIC
async function startMusic() {
  try {
    await music.play();
    musicPlaying = true;
  } catch (error) {
    console.log('Musik tidak dapat diputar:', error);
  }

  updateMusicButton();
}

// OPENING BUTTON
function startStory() {
  startMusic();
  nextScreen('intro');
}

// NORMAL PAGE TRANSITION
function nextScreen(id) {

  screens.forEach(screen => {
    screen.classList.remove('active');
  });

  // Jika keluar dari video, hentikan video dan pulihkan volume.
  if (id !== 'videoMemory') {
    video.pause();
    music.volume = NORMAL_VOLUME;
  }

  setTimeout(() => {
    document.getElementById(id).classList.add('active');
  }, 100);
}

// GO TO VIDEO
// Dipanggil langsung dari klik pengguna agar browser
// lebih memungkinkan mengizinkan video bersuara.
async function goToVideo() {

  screens.forEach(screen => {
    screen.classList.remove('active');
  });

  document.getElementById('videoMemory').classList.add('active');

  // Kecilkan background music.
  music.volume = VIDEO_BACKGROUND_VOLUME;

  // Video mulai dari awal.
  video.currentTime = 0;
  video.volume = 1;
  video.muted = false;

  try {
    await video.play();
  } catch (error) {
    console.log('Video perlu ditekan manual untuk diputar.');
    // Pengunjung masih bisa menekan tombol play
    // pada kontrol video.
  }
}

// WHEN VIDEO STARTS
video.addEventListener('play', () => {
  music.volume = VIDEO_BACKGROUND_VOLUME;
});

// WHEN VIDEO ENDS
video.addEventListener('ended', () => {
  music.volume = NORMAL_VOLUME;
});

// IF VIDEO IS PAUSED
video.addEventListener('pause', () => {
  if (!video.ended && !video.seeking) {
    music.volume = NORMAL_VOLUME;
  }
});

// MUSIC CONTROL BUTTON
musicControl.addEventListener('click', async () => {

  if (musicMuted) {
    musicMuted = false;
    music.muted = false;
    await startMusic();

  } else {
    musicMuted = true;
    music.muted = true;
  }

  updateMusicButton();
});

// FLOATING HEARTS AND STARS
function createParticle() {

  const particle = document.createElement('span');

  particle.className = 'particle';

  const symbols = ['♡', '✧', '✦', '♥', '⋆'];

  particle.textContent =
    symbols[Math.floor(Math.random() * symbols.length)];

  particle.style.left = Math.random() * 100 + '%';

  particle.style.fontSize =
    (Math.random() * 15 + 10) + 'px';

  const duration = Math.random() * 8 + 7;

  particle.style.animationDuration = duration + 's';

  particles.appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, duration * 1000);
}

// CREATE PARTICLES EVERY 700MS
setInterval(createParticle, 700);
