
const opening = document.getElementById("opening");
const mainContent = document.getElementById("mainContent");
const enterButton = document.getElementById("enterButton");

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");

const heroImage = document.getElementById("heroImage");

const photos = [
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85"
];

let currentPhoto = 0;

// Memperbarui tampilan tombol musik
function updateMusicButton() {
    if (backgroundMusic.paused) {
        musicIcon.textContent = "♫";
        musicLabel.textContent = "Play music";
    } else {
        musicIcon.textContent = "Ⅱ";
        musicLabel.textContent = "Pause music";
    }
}

// Membuka website dan memutar musik otomatis
enterButton.addEventListener("click", async () => {
    opening.classList.add("hidden");
    mainContent.classList.remove("hidden");
    musicButton.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Musik mulai setelah tombol pembuka diklik
    try {
        await backgroundMusic.play();
    } catch (error) {
        console.log("Musik belum dapat diputar:", error);
        musicLabel.textContent = "Klik untuk play";
    }

    updateMusicButton();
});

// Tombol pause dan play musik
musicButton.addEventListener("click", async () => {
    if (backgroundMusic.paused) {
        try {
            await backgroundMusic.play();
        } catch (error) {
            console.log("Musik gagal diputar:", error);
        }
    } else {
        backgroundMusic.pause();
    }

    updateMusicButton();
});

backgroundMusic.addEventListener("play", updateMusicButton);
backgroundMusic.addEventListener("pause", updateMusicButton);

// Slideshow foto otomatis setiap 5 detik
function changePhoto() {
    currentPhoto = (currentPhoto + 1) % photos.length;

    heroImage.style.opacity = "0";

    setTimeout(() => {
        heroImage.src = photos[currentPhoto];

        heroImage.onload = () => {
            heroImage.style.opacity = "1";
        };

        heroImage.onerror = () => {
            heroImage.style.opacity = "1";
        };
    }, 400);
}

setInterval(changePhoto, 5000);
