// The career shape: four layers, one per step. Each starts at its own point in time
// and adds to the height of everything before it.
const WIDTH = 1440;
const BASE = 300;
const layers = [
  { start: -520, rise: 1100, height: 74 },
  { start: 300, rise: 520, height: 56 },
  { start: 640, rise: 500, height: 62 },
  { start: 960, rise: 520, height: 70 },
];
const smooth = (value) => {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
};

// grown: 0 to 1 for each layer. Returns the paths from the top layer down, each filled to the floor.
export function layerPaths(time = 0, grown = [1, 1, 1, 1]) {
  const tops = layers.map(() => []);
  for (let x = 0; x <= WIDTH; x += 16) {
    let height = 0;
    layers.forEach((layer, i) => {
      // Each layer swells by its own thickness, so it is truly absent before its start
      const swell = 1 + Math.sin(x / 150 - time * 0.7 + i * 0.9) * 0.11 + Math.sin(x / 67 + time * 0.45 + i) * 0.03;
      height += layer.height * smooth((x - layer.start) / layer.rise) * smooth(grown[i]) * swell;
      tops[i].push(`${x} ${(BASE - height).toFixed(1)}`);
    });
  }
  return tops.map((points) => `M0 ${BASE}L${points.join('L')}L${WIDTH} ${BASE}z`);
}

export function animate(career) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const paths = [...career.querySelectorAll('[data-layer]')];
  const grown = layers.map(() => 0);
  let time = 0;
  let visible = false;
  let frame = 0;
  const draw = () => {
    const shapes = layerPaths(time, grown);
    paths.forEach((path) => path.setAttribute('d', shapes[path.dataset.layer]));
  };
  const run = () => {
    if (frame || !visible) return;
    let last = performance.now();
    const loop = (now) => {
      frame = 0;
      if (!visible) return;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const { top } = career.getBoundingClientRect();
      const progress = (window.innerHeight * 0.85 - top) / (window.innerHeight * 0.45);
      let growing = false;
      grown.forEach((value, i) => {
        // Layers only grow, so scrolling back never takes the story apart
        const goal = Math.max(value, Math.min(1, Math.max(0, (progress - i * 0.2) / 0.4)));
        growing ||= goal - value > 0.001;
        grown[i] = value + (goal - value) * Math.min(1, dt * 4);
      });
      const paused = document.documentElement.classList.contains('is-paused');
      if (!paused) time += dt;
      if (!paused || growing) draw();
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
  };
  draw();
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    run();
  }).observe(career);
}
