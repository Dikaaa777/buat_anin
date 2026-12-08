
// ==========================================
// ELEMENT SELECTORS
// ==========================================

const screens = document.querySelectorAll('.screen');

const music = document.getElementById('bgMusic');
const video = document.getElementById('memoryVideo');

const musicControl = document.getElementById('musicControl');
const musicText = document.getElementById('musicText');
const musicIcon = document.getElementById('musicIcon');

const particles = document.getElementById('particles');
const videoError = document.getElementById('videoError');

// ==========================================
// AUDIO SETTINGS
// ==========================================

const NORMAL_VOLUME = 0.35;
const VIDEO_BACKGROUND_VOLUME = 0.12;

let musicPlaying = false;
let musicMuted = false;

// ==========================================
// INITIAL SETTINGS
// ==========================================

music.volume = NORMAL_VOLUME;
video.volume = 1;

// ==========================================
// MUSIC BUTTON STATUS
// ==========================================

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

// ==========================================
// START BACKGROUND MUSIC
// ==========================================

async function startMusic() {

    if (musicMuted) return;

    try {

        await music.play();

        musicPlaying = true;

    } catch (error) {

        musicPlaying = false;

        console.log(
            'Musik belum dapat diputar:',
            error
        );
    }

    updateMusicButton();
}

// ==========================================
// AUTOPLAY MUSIC
// ==========================================

window.addEventListener('load', () => {

    startMusic();

});

// ==========================================
// OPENING BUTTON
// ==========================================

function startStory() {

    startMusic();

    nextScreen('intro');

}

// ==========================================
// PAGE TRANSITION
// ==========================================

function nextScreen(id) {

    screens.forEach(screen => {

        screen.classList.remove('active');

    });

    // Hentikan video jika berpindah halaman.

    if (id !== 'videoMemory') {

        video.pause();

        music.volume = NORMAL_VOLUME;

    }

    setTimeout(() => {

        const targetScreen = document.getElementById(id);

        if (targetScreen) {

            targetScreen.classList.add('active');

        }

    }, 100);

}

// ==========================================
// GO TO VIDEO
// ==========================================

async function goToVideo() {

    screens.forEach(screen => {

        screen.classList.remove('active');

    });

    const videoScreen = document.getElementById('videoMemory');

    videoScreen.classList.add('active');

    // Reset video error.

    if (videoError) {

        videoError.hidden = true;

    }

    // Kecilkan musik latar.

    music.volume = VIDEO_BACKGROUND_VOLUME;

    // Reset video.

    video.pause();

    video.currentTime = 0;

    video.muted = false;

    video.volume = 1;

    try {

        // Memulai video setelah pengguna menekan tombol.

        await video.play();

    } catch (error) {

        console.log(
            'Autoplay video gagal:',
            error
        );

        // Pengguna tetap bisa menekan tombol Play.

        music.volume = NORMAL_VOLUME;
    }

}

// ==========================================
// VIDEO EVENT: PLAY
// ==========================================

video.addEventListener('play', () => {

    music.volume = VIDEO_BACKGROUND_VOLUME;

    if (videoError) {

        videoError.hidden = true;

    }

});

// ==========================================
// VIDEO EVENT: PAUSE
// ==========================================

video.addEventListener('pause', () => {

    if (!video.ended) {

        music.volume = NORMAL_VOLUME;

    }

});

// ==========================================
// VIDEO EVENT: ENDED
// ==========================================

video.addEventListener('ended', () => {

    music.volume = NORMAL_VOLUME;

});

// ==========================================
// VIDEO EVENT: ERROR
// ==========================================

video.addEventListener('error', () => {

    console.error(
        'Video gagal dimuat:',
        video.error
    );

    if (videoError) {

        videoError.hidden = false;

    }

    music.volume = NORMAL_VOLUME;

});

// ==========================================
// VIDEO EVENT: LOADED
// ==========================================

video.addEventListener('loadedmetadata', () => {

    console.log(
        'Video berhasil dimuat.',
        'Durasi:',
        video.duration,
        'detik'
    );

});

// ==========================================
// MUSIC CONTROL BUTTON
// ==========================================

musicControl.addEventListener('click', async () => {

    if (!musicMuted) {

        // MUTE MUSIC.

        musicMuted = true;

        music.muted = true;

        musicPlaying = false;

    } else {

        // UNMUTE MUSIC.

        musicMuted = false;

        music.muted = false;

        await startMusic();

    }

    updateMusicButton();

});

// ==========================================
// MUSIC EVENT LISTENERS
// ==========================================

music.addEventListener('play', () => {

    musicPlaying = true;

    updateMusicButton();

});

music.addEventListener('pause', () => {

    musicPlaying = false;

    updateMusicButton();

});

music.addEventListener('error', () => {

    console.error(
        'Background music gagal dimuat.'
    );

    musicPlaying = false;

    updateMusicButton();

});

// ==========================================
// FLOATING HEARTS AND STARS
// ==========================================

function createParticle() {

    const particle = document.createElement('span');

    particle.className = 'particle';

    const symbols = [
        '♡',
        '✧',
        '✦',
        '♥',
        '⋆'
    ];

    particle.textContent =
        symbols[
            Math.floor(Math.random() * symbols.length)
        ];

    particle.style.left =
        Math.random() * 100 + '%';

    particle.style.fontSize =
        (Math.random() * 15 + 10) + 'px';

    const duration =
        Math.random() * 8 + 7;

    particle.style.animationDuration =
        duration + 's';

    particles.appendChild(particle);

    setTimeout(() => {

        particle.remove();

    }, duration * 1000);

}

// ==========================================
// CREATE PARTICLES EVERY 700MS
// ==========================================

setInterval(createParticle, 700);

// ==========================================
// INITIAL MUSIC BUTTON
// ==========================================

updateMusicButton();
