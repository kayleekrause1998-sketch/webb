const trailHost = document.getElementById('trail-section');
const trailLayer = document.getElementById('trail-layer');
const trailPoints = [];

trailHost.addEventListener('mousemove', (e) => {
  const box = trailHost.getBoundingClientRect();
  trailPoints.push({
    x: e.clientX - box.left,
    y: e.clientY - box.top,
    life: 255
  });

  if (trailPoints.length > 24) {
    trailPoints.shift();
  }
});

new p5((p) => {
  p.setup = () => {
    const canvas = p.createCanvas(trailHost.offsetWidth, trailHost.offsetHeight);
    canvas.parent(trailLayer);
  };

  p.windowResized = () => {
    p.resizeCanvas(trailHost.offsetWidth, trailHost.offsetHeight);
  };

  p.draw = () => {
    p.clear();

    for (let i = trailPoints.length - 1; i >= 0; i--) {
      const dot = trailPoints[i];
      dot.life -= 10;

      p.noStroke();
      p.fill(255, 0, 0, dot.life);
      p.circle(dot.x, dot.y, p.map(i, 0, trailPoints.length, 18, 4));

      if (dot.life <= 0) {
        trailPoints.splice(i, 1);
      }
    }
  };
});