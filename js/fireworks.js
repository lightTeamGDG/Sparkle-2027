class Fireworks {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext("2d");
    this.particles = [];
    this.running = false;
    this.interval = null;

    this.resize();
    window.addEventListener("resize", () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.canvas.classList.remove("hidden");

    this.burst();
    this.interval = setInterval(() => this.burst(), 550);
    this.animate();
  }

  burst() {
    const x = Math.random() * this.canvas.width;
    const y = Math.random() * (this.canvas.height * 0.55);
    const colors = ["#FFD700", "#FF3B30", "#00E5FF", "#A855F7", "#FFFFFF", "#F97316"];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const count = 50;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      const speed = Math.random() * 4.5 + 1.5;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color,
        decay: Math.random() * 0.015 + 0.008,
        size: Math.random() * 2 + 1.5
      });
    }
  }

  animate() {
    if (!this.running) return;
    requestAnimationFrame(() => this.animate());

    this.ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles = this.particles.filter((p) => p.alpha > 0);
    for (const p of this.particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04;
      p.alpha -= p.decay;

      this.ctx.globalAlpha = Math.max(0, p.alpha);
      this.ctx.fillStyle = p.color;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fill();
    }
    this.ctx.globalAlpha = 1;
  }
}

window.sparkleFireworks = new Fireworks("fireworks-canvas");