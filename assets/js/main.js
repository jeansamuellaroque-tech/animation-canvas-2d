const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let circles = [];
let canvasWidth = 800;
let canvasHeight = 500;

canvas.width = canvasWidth;
canvas.height = canvasHeight;

// 🎯 Clase Circle (con física)
class Circle {
  constructor(x, y, radius, text) {
    this.posX = x;
    this.posY = y;
    this.radius = radius;
    this.text = text;

    this.dx = (Math.random() - 0.5) * 10;
    this.dy = (Math.random() - 0.5) * 10;

    this.gravity = 0.4;
    this.friction = 0.98;
  }

  draw(context) {
    context.beginPath();

    let gradient = context.createRadialGradient(
      this.posX, this.posY, this.radius * 0.2,
      this.posX, this.posY, this.radius
    );

    gradient.addColorStop(0, "rgba(255,255,255,0.8)");
    gradient.addColorStop(0.5, "rgba(255,255,255,0.2)");
    gradient.addColorStop(1, "rgba(255,255,255,0.05)");

    context.fillStyle = gradient;
    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2);
    context.fill();

    context.strokeStyle = "rgba(255,255,255,0.4)";
    context.stroke();

    context.fillStyle = "#fff";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(this.text, this.posX, this.posY);

    context.closePath();
  }

  update(context) {
    this.draw(context);

    // gravedad
    this.dy += this.gravity;

    // suelo
    if (this.posY + this.radius > canvasHeight) {
      this.posY = canvasHeight - this.radius;
      this.dy *= -this.friction;
    }

    // paredes
    if (this.posX + this.radius > canvasWidth) {
      this.posX = canvasWidth - this.radius;
      this.dx *= -this.friction;
    }

    if (this.posX - this.radius < 0) {
      this.posX = this.radius;
      this.dx *= -this.friction;
    }

    // techo
    if (this.posY - this.radius < 0) {
      this.posY = this.radius;
      this.dy *= -this.friction;
    }

    this.posX += this.dx;
    this.posY += this.dy;

    // detener poco a poco
    if (Math.abs(this.dx) < 0.05) this.dx = 0;
    if (Math.abs(this.dy) < 0.05) this.dy = 0;
  }
}

// 🎯 Generar círculos con EFECTOS
function generateCircles(n, effect) {
  circles = [];

  for (let i = 0; i < n; i++) {
    let radius = Math.random() * 25 + 15;
    let x, y;

    switch (effect) {
      case "top-left":
        x = radius;
        y = radius;
        break;

      case "top-right":
        x = canvasWidth - radius;
        y = radius;
        break;

      case "bottom-left":
        x = radius;
        y = canvasHeight - radius;
        break;

      case "bottom-right":
        x = canvasWidth - radius;
        y = canvasHeight - radius;
        break;

      case "top":
        x = Math.random() * canvasWidth;
        y = radius;
        break;

      case "bottom":
        x = Math.random() * canvasWidth;
        y = canvasHeight - radius;
        break;

      default:
        x = Math.random() * canvasWidth;
        y = Math.random() * canvasHeight;
    }

    circles.push(new Circle(x, y, radius, i + 1));
  }
}

// 🎮 Animación
function animate() {
  requestAnimationFrame(animate);
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  circles.forEach(c => c.update(ctx));
}

// 🎛️ CONTROLES (IMPORTANTE)
document.getElementById("applyBtn").addEventListener("click", () => {
  let n = parseInt(document.getElementById("numCircles").value);
  canvasWidth = parseInt(document.getElementById("canvasWidth").value);
  canvasHeight = parseInt(document.getElementById("canvasHeight").value);
  let effect = document.getElementById("effectType").value;

  canvas.width = canvasWidth;
  canvas.height = canvasHeight;

  generateCircles(n, effect);
});

// Inicial
generateCircles(5, "top");
animate();