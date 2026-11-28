const canvas = document.createElement("canvas");
document.body.appendChild(canvas);
const ctx = canvas.getContext("2d");

canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.width = "100%";
canvas.style.height = "100%";
canvas.style.pointerEvents = "none"; 
canvas.style.zIndex = "9999";

let width = window.innerWidth;
let height = window.innerHeight;
canvas.width = width;
canvas.height = height;

// Colores dorados y brillantes para las chispas
const colores = ["#ffd700", "#ffdf00", "#fbbf24", "#ffffff"]; 
const chispas = [];
// Aumenté un poquito la cantidad para que se vea más mágico
const cantidadChispas = 100; 

class Chispa {
  constructor() {
    this.x = Math.random() * width;
    this.y = Math.random() * height; 
    this.size = Math.random() * 3 + 1; 
    this.color = colores[Math.floor(Math.random() * colores.length)];
    this.speedY = Math.random() * 1.5 + 0.5; 
    this.speedX = Math.random() * 1 - 0.5;
    this.alpha = Math.random() * 0.5 + 0.5; 
    this.fade = Math.random() * 0.02 + 0.005;
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.alpha -= this.fade;

    if (this.alpha <= 0 || this.y > height) {
      this.y = -10;
      this.x = Math.random() * width;
      this.alpha = 1;
    }
  }

  draw() {
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

for (let i = 0; i < cantidadChispas; i++) {
  chispas.push(new Chispa());
}

function animate() {
  ctx.clearRect(0, 0, width, height);
  chispas.forEach(chispa => {
    chispa.update();
    chispa.draw();
  });
  requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;
});