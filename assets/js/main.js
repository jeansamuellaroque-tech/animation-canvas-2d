const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const window_height = window.innerHeight;
const window_width = window.innerWidth;

canvas.height = window_height;
canvas.width = window_width;

let circles = [];

class Circle {
  constructor(x, y, radius, color, text, speed) {
    this.posX = x;
    this.posY = y;
    this.radius = radius;
    this.color = color;
    this.text = text;

    this.dx = speed;
    this.dy = speed;
  }

  draw(context) {
    context.beginPath();

    context.strokeStyle = this.color;
    context.lineWidth = 2;
    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2);
    context.stroke();

    context.fillStyle = this.color;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "16px Arial";
    context.fillText(this.text, this.posX, this.posY);

    context.closePath();
  }

  update(context) {
    this.draw(context);

    // Rebotes con corrección de posición
    if (this.posX + this.radius > window_width) {
      this.posX = window_width - this.radius;
      this.dx *= -1;
    }

    if (this.posX - this.radius < 0) {
      this.posX = this.radius;
      this.dx *= -1;
    }

    if (this.posY + this.radius > window_height) {
      this.posY = window_height - this.radius;
      this.dy *= -1;
    }

    if (this.posY - this.radius < 0) {
      this.posY = this.radius;
      this.dy *= -1;
    }

    this.posX += this.dx;
    this.posY += this.dy;
  }
}

// 🎯 Generar círculos dinámicamente
function generateCircles(n) {
  circles = [];

  for (let i = 0; i < n; i++) {
    let radius = Math.floor(Math.random() * 40 + 20);

    let x = Math.random() * (window_width - 2 * radius) + radius;
    let y = Math.random() * (window_height - 2 * radius) + radius;

    let speed = Math.random() * 4 + 1;

    let color = `hsl(${Math.random() * 360}, 70%, 50%)`;

    circles.push(new Circle(x, y, radius, color, i + 1, speed));
  }
}

// 🎮 Animación
function animate() {
  requestAnimationFrame(animate);
  ctx.clearRect(0, 0, window_width, window_height);

  circles.forEach(circle => circle.update(ctx));
}

// 🎛️ Evento del botón
document.getElementById("generateBtn").addEventListener("click", () => {
  const n = parseInt(document.getElementById("numCircles").value);
  generateCircles(n);
});

// Inicial
generateCircles(5);
animate();