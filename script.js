const tank = document.getElementById('tank');
const template = document.getElementById('item-template');
const lightSlider = document.getElementById('light');
const flowSlider = document.getElementById('flow');

const paletteButtons = document.querySelectorAll('[data-type]');
const randomizeButton = document.getElementById('randomize');
const clearButton = document.getElementById('clear');

let dragging = null;
let flowAnimationId = null;

function placeItem(type, x, y) {
  const node = template.content.firstElementChild.cloneNode(true);
  node.dataset.type = type;
  node.style.left = `${x}px`;
  node.style.top = `${y}px`;
  node.dataset.baseX = x.toString();

  node.addEventListener('pointerdown', (event) => {
    dragging = node;
    node.setPointerCapture(event.pointerId);
  });

  node.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const rect = tank.getBoundingClientRect();
    const nx = Math.max(10, Math.min(rect.width - 10, event.clientX - rect.left));
    const ny = Math.max(10, Math.min(rect.height - 10, event.clientY - rect.top));
    dragging.style.left = `${nx}px`;
    dragging.style.top = `${ny}px`;
    dragging.dataset.baseX = nx.toString();
  });

  node.addEventListener('pointerup', () => {
    dragging = null;
  });

  node.addEventListener('dblclick', () => {
    node.remove();
  });

  tank.appendChild(node);
}

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function randomizeScene() {
  tank.innerHTML = '';
  const types = ['rock', 'coral', 'seaweed', 'anemone'];
  const count = randomBetween(9, 14);
  const rect = tank.getBoundingClientRect();

  for (let i = 0; i < count; i += 1) {
    const type = types[randomBetween(0, types.length - 1)];
    const x = randomBetween(40, rect.width - 40);
    const y = randomBetween(80, rect.height - 40);
    placeItem(type, x, y);
  }
}

function updateLighting() {
  const value = Number(lightSlider.value);
  const brightness = 0.6 + value / 100;
  tank.style.filter = `brightness(${brightness}) saturate(${0.75 + value / 130})`;
}

function updateFlow() {
  const strength = Number(flowSlider.value);
  const items = tank.querySelectorAll('.item');
  const sway = strength / 22;

  if (flowAnimationId) cancelAnimationFrame(flowAnimationId);

  let frame = 0;
  const animate = () => {
    frame += 0.07;
    items.forEach((item, index) => {
      const baseX = Number(item.dataset.baseX || 0);
      const offset = Math.sin(frame + index * 0.6) * sway;
      item.style.left = `${baseX + offset}px`;
      const scale = 1 + Math.min(0.08, strength / 800);
      item.style.transform = `translate(-50%, -50%) scale(${scale})`;
    });
    flowAnimationId = requestAnimationFrame(animate);
  };

  animate();
}

paletteButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const rect = tank.getBoundingClientRect();
    const x = randomBetween(60, rect.width - 60);
    const y = randomBetween(80, rect.height - 50);
    placeItem(button.dataset.type, x, y);
    updateFlow();
  });
});

randomizeButton.addEventListener('click', () => {
  randomizeScene();
  updateFlow();
});

clearButton.addEventListener('click', () => {
  tank.innerHTML = '';
});

lightSlider.addEventListener('input', updateLighting);
flowSlider.addEventListener('input', updateFlow);

randomizeScene();
updateLighting();
updateFlow();
