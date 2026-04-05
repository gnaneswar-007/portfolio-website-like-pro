const canvas = document.getElementById("vfx-bg");
const ctx = canvas.getContext("2d");
let w, h;
let particles = [];

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

function createParticles(count = 60) {
  particles = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: Math.random() * 2 + 0.5,
      alpha: Math.random() * 0.6 + 0.2,
    });
  }
}
createParticles();

function draw() {
  ctx.clearRect(0, 0, w, h);

  // gradient background glow
  const gradient = ctx.createRadialGradient(
    w * 0.2,
    h * 0.1,
    0,
    w * 0.2,
    h * 0.1,
    w * 0.8
  );
  gradient.addColorStop(0, "rgba(91, 140, 255, 0.16)");
  gradient.addColorStop(1, "rgba(5, 6, 17, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);

  // particles
  ctx.fillStyle = "#5b8cff";
  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > w) p.vx *= -1;
    if (p.y < 0 || p.y > h) p.vy *= -1;

    ctx.globalAlpha = p.alpha;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // lines between close particles
  ctx.globalAlpha = 0.35;
  ctx.strokeStyle = "rgba(91, 140, 255, 0.35)";
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i];
      const b = particles[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 140) {
        ctx.lineWidth = (140 - dist) / 700;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(draw);
}
draw();
