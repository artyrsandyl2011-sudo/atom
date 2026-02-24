const sections = [
    document.getElementById("stars"),
    document.getElementById("earth"),
    document.getElementById("safety")
];

const button = document.getElementById("nextBtn");
let currentIndex = -1;

button.addEventListener("click", () => {

    sections.forEach(section => section.classList.add("hidden"));

    currentIndex++;
    if (currentIndex >= sections.length) {
        currentIndex = 0;
    }

    sections[currentIndex].classList.remove("hidden");
});


// 🔥 Анімація плазми
const canvas = document.getElementById("plasmaCanvas");
const ctx = canvas.getContext("2d");

canvas.width = canvas.offsetWidth;
canvas.height = 400;

let particles = [];

for (let i = 0; i < 120; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 3 + 1,
        dx: (Math.random() - 0.5) * 2,
        dy: (Math.random() - 0.5) * 2
    });
}

function animate() {
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "orange";
    particles.forEach(p => {
        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
    });

    requestAnimationFrame(animate);
}

animate();