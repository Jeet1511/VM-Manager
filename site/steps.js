const steps = Array.from(document.querySelectorAll('#workflow details'));
const assembly = document.querySelector('.assembly');
const label = document.querySelector('#figure');
const layers = ['01 / Guest image', '02 / Resources', '03 / Installation'];
function updateAssembly() {
  const current = steps.findIndex((step) => step.open);
  assembly.dataset.stage = String(current);
  label.textContent = layers[current] ?? 'VM / Assembled';
}
steps.forEach((step) => step.addEventListener('toggle', updateAssembly));
updateAssembly();
