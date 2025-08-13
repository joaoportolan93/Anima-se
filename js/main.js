// Seletores principais
const form = document.getElementById('anim-controls');
const animBox = document.getElementById('anim-box-1');
const playBtn = document.getElementById('play-btn');
const pauseBtn = document.getElementById('pause-btn');
const restartBtn = document.getElementById('restart-btn');
const codePanel = document.getElementById('generated-code');
const previewArea = document.getElementById('preview-area');

let animeInstance = null;

// Função para coletar valores do formulário
function getAnimConfig() {
  const data = new FormData(form);
  const config = {};
  for (const [key, value] of data.entries()) {
    if (["loop", "infinite", "autoplay"].includes(key)) {
      config[key] = form.elements[key].checked;
    } else if (["scale", "scaleX", "scaleY", "opacity"].includes(key)) {
      config[key] = parseFloat(value);
    } else if (["duration", "delay", "translateX", "translateY", "translateZ", "rotate", "rotateX", "rotateY", "rotateZ"].includes(key)) {
      config[key] = Number(value);
    } else {
      config[key] = value;
    }
  }
  // Ajuste para loop infinito
  if (config.loop && config.infinite) config.loop = true;
  return config;
}

// Função para gerar múltiplos boxes
function renderBoxes(count) {
  previewArea.innerHTML = '';
  for (let i = 1; i <= count; i++) {
    const box = document.createElement('div');
    box.className = 'anim-box';
    box.id = `anim-box-${i}`;
    previewArea.appendChild(box);
  }
}

// Atualiza valores dos sliders em tempo real (inclui staggerDelay)
form.querySelectorAll('input[type="range"], input[type="number"]').forEach(input => {
  input.addEventListener('input', e => {
    if (input.type === 'range' && input.nextElementSibling && input.nextElementSibling.classList.contains('value')) {
      input.nextElementSibling.textContent = input.value;
    }
    if (input.name === 'elementsCount') {
      renderBoxes(Number(input.value));
    }
    updateAnimation();
  });
});

// Atualiza preview ao mudar quantidade de elementos
form.elements['elementsCount'].addEventListener('change', e => {
  renderBoxes(Number(e.target.value));
  updateAnimation();
});

// Inputs de cor e select
form.querySelectorAll('input[type="color"], select').forEach(input => {
  input.addEventListener('input', updateAnimation);
});
// Checkboxes
form.querySelectorAll('input[type="checkbox"]').forEach(input => {
  input.addEventListener('change', updateAnimation);
});

// Função para atualizar animação
function updateAnimation() {
  const config = getAnimConfig();
  const count = Number(config.elementsCount) || 1;
  renderBoxes(count);
  // Seleciona todos os boxes
  const targets = Array.from(document.querySelectorAll('.anim-box'));
  if (animeInstance) animeInstance.pause();
  animeInstance = window.createAnime(targets, config);
  updateCodePanel(config);
}

// Botões de controle
playBtn.addEventListener('click', () => {
  if (animeInstance) animeInstance.play();
});
pauseBtn.addEventListener('click', () => {
  if (animeInstance) animeInstance.pause();
});
restartBtn.addEventListener('click', () => {
  if (animeInstance) {
    animeInstance.restart();
  }
});

// Atualiza painel de código
function updateCodePanel(config) {
  if (window.generateAnimeCode) {
    codePanel.textContent = window.generateAnimeCode(config);
    if (window.Prism) Prism.highlightElement(codePanel);
  }
}

// Feedback visual ao copiar código
const copyBtn = document.getElementById('copy-btn');
if (copyBtn) {
  const clipboard = new ClipboardJS('#copy-btn', {
    text: function() {
      return codePanel.textContent;
    }
  });
  clipboard.on('success', function(e) {
    const original = copyBtn.textContent;
    copyBtn.textContent = 'Copiado!';
    copyBtn.setAttribute('aria-live', 'polite');
    setTimeout(() => {
      copyBtn.textContent = original;
    }, 1500);
    e.clearSelection();
  });
}

// Inicialização
window.addEventListener('DOMContentLoaded', () => {
  const count = Number(form.elements['elementsCount'].value) || 1;
  renderBoxes(count);
  updateAnimation();
});
window.updateAnimation = updateAnimation;
