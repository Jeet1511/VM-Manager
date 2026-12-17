const viewer = document.querySelector('.assembly');
const scene = viewer.querySelector('.scene');
const controls = viewer.querySelector('.viewer-controls');
const replay = viewer.querySelector('.replay');
const label = viewer.querySelector('#figure');
const halo = viewer.querySelector('.scene-halo');
const machine = viewer.querySelector('.machine');
const buttons = [...controls.querySelectorAll('[data-step]')];
const steps = [...document.querySelectorAll('#workflow details')];
const allowedMotion = window.matchMedia(
  '(prefers-reduced-motion: no-preference)',
);
const labels = ['Guest image', 'Machine resources', 'Installation'];

let currentStage;
let pulse;
let pointerFrame = 0;

function flashHalo() {
  pulse?.cancel();
  if (!allowedMotion.matches) return;
  pulse = halo.animate(
    [
      { opacity: 0, transform: 'scale(.68)' },
      { opacity: 0.85, offset: 0.27 },
      { opacity: 0, transform: 'scale(1.2)' },
    ],
    { duration: 930, easing: 'cubic-bezier(.16,.75,.25,1)' },
  );
}

function syncViewer() {
  const next = steps.findIndex((step) => step.open);
  if (next === currentStage) return;
  const initial = currentStage === undefined;
  currentStage = next;
  viewer.dataset.stage = String(next);
  label.textContent = labels[next] ?? 'Assembled';
  buttons.forEach((button, index) => {
    button.setAttribute('aria-pressed', String(index === next));
  });
  if (!initial) flashHalo();
}

function playAssembly() {
  if (!allowedMotion.matches) return;
  scene.classList.remove('booting');
  // Resolve styles before restoring the class so Replay restarts mid-animation.
  void machine.offsetWidth;
  scene.classList.add('booting');
  flashHalo();
}

function resetPointerPose() {
  cancelAnimationFrame(pointerFrame);
  pointerFrame = 0;
  scene.style.removeProperty('--lean-x');
  scene.style.removeProperty('--lean-y');
  scene.style.removeProperty('--glow-x');
  scene.style.removeProperty('--glow-y');
}

function pointScene(event) {
  if (event.pointerType === 'touch' || !allowedMotion.matches) return;
  cancelAnimationFrame(pointerFrame);
  pointerFrame = requestAnimationFrame(() => {
    const bounds = scene.getBoundingClientRect();
    const x = Math.min(
      1,
      Math.max(0, (event.clientX - bounds.left) / bounds.width),
    );
    const y = Math.min(
      1,
      Math.max(0, (event.clientY - bounds.top) / bounds.height),
    );
    scene.style.setProperty('--lean-x', ((0.5 - y) * 14).toFixed(2) + 'deg');
    scene.style.setProperty('--lean-y', ((x - 0.5) * 20).toFixed(2) + 'deg');
    scene.style.setProperty('--glow-x', (x * 100).toFixed(1) + '%');
    scene.style.setProperty('--glow-y', (y * 100).toFixed(1) + '%');
    pointerFrame = 0;
  });
}

buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    steps[index].open = true;
    syncViewer();
  });
});
steps.forEach((step) => step.addEventListener('toggle', syncViewer));
replay.addEventListener('click', playAssembly);
machine.addEventListener('animationend', (event) => {
  if (event.animationName === 'assemble') scene.classList.remove('booting');
});
scene.addEventListener('pointermove', pointScene);
scene.addEventListener('pointerleave', resetPointerPose);
scene.addEventListener('pointercancel', resetPointerPose);
allowedMotion.addEventListener('change', () => {
  if (allowedMotion.matches) return;
  scene.classList.remove('booting');
  pulse?.cancel();
  resetPointerPose();
});
controls.hidden = false;
syncViewer();
playAssembly();
