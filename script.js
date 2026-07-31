// ==========================================
// PASSWORD
// ==========================================
const PASSWORD = "06042026";

// ==========================================
// SURAT CINTA
// ==========================================
const letterText = `Selamat anniversary yang keempat, sayang. 🤍

Empat bulan. Seratus dua puluh tiga hari. Mungkin bagi sebagian orang itu hanyalah angka yang belum terlalu besar. Namun bagiku, setiap harinya menyimpan begitu banyak cerita, tawa, pelajaran, dan rasa syukur karena dipertemukan denganmu.

Terima kasih karena telah membuat hari-hariku menjadi lebih berwarna. Terima kasih atas kesabaranmu, perhatianmu, candaanmu, dan kasih sayangmu yang selalu membuatku merasa dicintai. Bersamamu, aku belajar bahwa cinta yang tulus bukanlah tentang hubungan yang sempurna, melainkan tentang seseorang yang tetap memilih tinggal, mendengarkan, memahami, dan terus berjuang bersama.

Terima kasih telah menjadi rumah yang selalu membuatku merasa aman. Tempatku pulang setelah hari yang melelahkan, dan tempat yang membuatku percaya bahwa hubungan yang sehat, tulus, dan saling mendewasakan benar-benar ada.

Terima kasih telah memilihku selama seratus dua puluh tiga hari terakhir.

Dan jika esok, lusa, tahun depan, atau puluhan tahun lagi aku masih diberi kesempatan untuk memilih, maka jawabanku akan tetap sama.

Aku akan selalu memilihmu.

With all my love,

Alfi ❤️`;

// ==========================================
// LOGIN PASSWORD
// ==========================================
function checkPassword() {

    const input = document.getElementById("password").value.trim();
    const error = document.getElementById("error");

    if (input === PASSWORD) {

        // animasi amplop
        const envelope = document.querySelector(".envelope");
        envelope.style.transform = "scale(1.2) rotate(-10deg)";
        envelope.style.transition = "0.6s";

        setTimeout(() => {

            document.getElementById("loginPage").classList.add("hidden");
            document.getElementById("mainPage").classList.remove("hidden");

            typeWriter();
            startCounter();

        }, 700);

    } else {

        error.textContent = "Password salah 🤍";

    }

}

// ==========================================
// TYPEWRITER
// ==========================================
function typeWriter() {

    const letter = document.getElementById("letter");
    letter.textContent = "";

    let i = 0;

    const typing = setInterval(() => {

        letter.textContent += letterText.charAt(i);

        i++;

        if (i >= letterText.length) {
            clearInterval(typing);
        }

    }, 20);

}

// ==========================================
// COUNTER
// ==========================================
let counterStarted = false;

function startCounter() {

    if (counterStarted) return;
    counterStarted = true;

    const startDate = new Date("2026-04-06T00:00:00");

    setInterval(() => {

        const now = new Date();
        const diff = now - startDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        document.getElementById("counterText").textContent =
            `${days} hari ${hours} jam ${minutes} menit ${seconds} detik`;

    }, 1000);

}

// ==========================================
// MUSIK YOUTUBE
// ==========================================
let musicPlaying = false;

function toggleMusic() {
    const player = document.getElementById("musicPlayer");
    const button = document.getElementById("musicBtn");

    if (!musicPlaying) {
        player.src =
            "https://www.youtube.com/embed/gtDiJcK-v18?autoplay=1&loop=1&playlist=gtDiJcK-v18";

        button.textContent = "⏸ Pause Musik";
    } else {
        player.src =
            "https://www.youtube.com/embed/gtDiJcK-v18?loop=1&playlist=gtDiJcK-v18";

        button.textContent = "🎵 Putar Musik";
    }

    musicPlaying = !musicPlaying;
}

// ==========================================
// QUIZ
// ==========================================
function checkQuiz() {

    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    if (!q1 || !q2 || !q3) {

        alert("Sayang, isi semua pertanyaannya dulu ya 🤍");
        return;

    }

    const benar =
        q1.value === "1" &&
        q2.value === "1" &&
        q3.value === "1";

    if (benar) {

        document.getElementById("popup").classList.remove("hidden");
        createHearts();

    } else {

        alert("Masih ada jawaban yang salah, coba lagi ya sayang 🥺");

    }

}

// ==========================================
// POPUP
// ==========================================
function closePopup() {

    document.getElementById("popup").classList.add("hidden");

}

// ==========================================
// EFEK HATI
// ==========================================
function createHearts() {

    for (let i = 0; i < 30; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "💖";

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "%";
        heart.style.top = "100%";
        heart.style.fontSize = (20 + Math.random() * 20) + "px";
        heart.style.pointerEvents = "none";
        heart.style.zIndex = "9999";
        heart.style.transition = "transform 3s linear, opacity 3s linear";

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.style.transform =
                `translateY(-${window.innerHeight + 200}px)`;

            heart.style.opacity = "0";

        }, 50);

        setTimeout(() => {

            heart.remove();

        }, 3200);

    }

}

// ==========================================
// ENTER PASSWORD
// ==========================================
document.addEventListener("DOMContentLoaded", () => {

    const input = document.getElementById("password");

    input.addEventListener("keypress", (e) => {

        if (e.key === "Enter") {
            checkPassword();
        }

    });

});