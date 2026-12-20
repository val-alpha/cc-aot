// Typed fixture untuk AOT test
// Fungsi typed akan di-optimize oleh AOT compiler

interface Point {
  x: number;
  y: number;
}

function addPoints(a: Point, b: Point): Point {
  return {
    x: a.x + b.x,
    y: a.y + b.y,
  };
}

function scalePoint(p: Point, factor: number): Point {
  return {
    x: p.x * factor,
    y: p.y * factor,
  };
}

function computeDistance(p: Point): number {
  return Math.sqrt(p.x * p.x + p.y * p.y);
}

// Hot loop untuk measuring performa
function hotLoop(iterations: number): number {
  let sum = 0;
  for (let i = 0; i < iterations; i++) {
    const p: Point = { x: i, y: i * 2 };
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
