// ===== FORESTRY GYAN DIWALI CELEBRATION =====

const diwaliContainer = document.getElementById(
    "diwali-celebration"
);

const greeting = document.getElementById(
    "diwaliGreeting"
);

const canvas = document.getElementById(
    "diwali-fireworks"
);

const ctx = canvas.getContext("2d");

let fireworks = [];
let animationFrame;
let celebrationActive = true;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

// Greeting appears after page load

window.addEventListener("load", () => {
    if (!reducedMotion) {
        setTimeout(() => {
            greeting.classList.add("show");
        }, 1000);
    }
});

// Close greeting

function closeDiwali() {
    greeting.classList.remove("show");
}

// Canvas size

function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

// Firework particles

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;

        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;

        this.alpha = 1;
        this.size = Math.random() * 2.5 + 1;
        this.gravity = 0.035;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        this.vy += this.gravity;
        this.vx *= 0.98;

        this.alpha -= 0.012;
    }

    draw() {
        ctx.globalAlpha = Math.max(0, this.alpha);

        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;

        ctx.beginPath();
        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
    }
}

// Create fireworks

function createFirework() {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight * 0.55;

    const colors = [
        "#FFD700",
        "#FF8C00",
        "#FFFFFF",
        "#FF5252",
        "#7CFC00"
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    for (let i = 0; i < 65; i++) {
        fireworks.push(
            new Particle(x, y, color)
        );
    }
}

// Animation

let lastFirework = 0;

function animateDiwali(time) {
    if (!celebrationActive) return;

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    if (time - lastFirework > 1000) {
        createFirework();
        lastFirework = time;
    }

    fireworks.forEach((particle, index) => {
        particle.update();
        particle.draw();

        if (particle.alpha <= 0) {
            fireworks.splice(index, 1);
        }
    });

    animationFrame = requestAnimationFrame(
        animateDiwali
    );
}

// Start celebration

if (!reducedMotion) {
    animationFrame = requestAnimationFrame(animateDiwali);
}

// Stop animation after 12 seconds

setTimeout(() => {
    celebrationActive = false;

    cancelAnimationFrame(animationFrame);

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

}, 12000);
