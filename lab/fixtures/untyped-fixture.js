// Untyped JavaScript fixture untuk perbandingan AOT vs JIT
// Kode untyped mungkin lebih lambat di AOT karena compiler tidak bisa prove type

function addPoints(a, b) {
  return {
    x: a.x + b.x,
    y: a.y + b.y,
  };
}

function scalePoint(p, factor) {
  return {
    x: p.x * factor,
    y: p.y * factor,
  };
}

function computeDistance(p) {
  return Math.sqrt(p.x * p.x + p.y * p.y);
}

// Hot loop
function hotLoop(iterations) {
  let sum = 0;
  for (let i = 0; i < iterations; i++) {
    const p = { x: i, y: i * 2 };
    const scaled = scalePoint(p, 1.5);
    const added = addPoints(scaled, p);
    sum += computeDistance(added);
  }
  return sum;
}

const iterations = parseInt(process.argv[2] || "100000", 10);
const start = performance.now();
const result = hotLoop(iterations);
const elapsed = performance.now() - start;

console.log(JSON.stringify({
  iterations,
  result: Math.round(result * 100) / 100,
  elapsedMs: Math.round(elapsed * 100) / 100,
}));
