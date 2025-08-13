// Presets de animação Anime.js
window.ANIME_PRESETS = {
  fadeIn: {
    translateY: 0,
    opacity: 0,
    duration: 900,
    easing: 'easeOutQuad',
    backgroundColor: '#6c47ff',
    color: '#fff',
    borderColor: '#00ffb2',
    autoplay: true
  },
  slideUp: {
    translateY: 80,
    opacity: 0.7,
    duration: 1100,
    easing: 'easeOutExpo',
    backgroundColor: '#00ffb2',
    color: '#23244a',
    borderColor: '#6c47ff',
    autoplay: true
  },
  bounce: {
    translateY: [0, -40, 0, -20, 0],
    opacity: 1,
    duration: 1200,
    easing: 'easeOutBounce',
    backgroundColor: '#6c47ff',
    color: '#fff',
    borderColor: '#00ffb2',
    autoplay: true
  },
  pulse: {
    scale: [1, 1.15, 1],
    opacity: 1,
    duration: 900,
    easing: 'easeInOutSine',
    backgroundColor: '#00ffb2',
    color: '#23244a',
    borderColor: '#6c47ff',
    autoplay: true
  }
};

// Aplica um preset nos controles
window.applyPreset = function(presetName) {
  const preset = window.ANIME_PRESETS[presetName];
  if (!preset) return;
  const form = document.getElementById('anim-controls');
  Object.entries(preset).forEach(([key, value]) => {
    if (form.elements[key]) {
      if (form.elements[key].type === 'checkbox') {
        form.elements[key].checked = !!value;
      } else {
        form.elements[key].value = value;
        // Atualiza valor visual do slider
        if (form.elements[key].type === 'range') {
          form.elements[key].nextElementSibling.textContent = value;
        }
      }
    }
  });
  // Dispara evento para atualizar animação
  if (typeof window.updateAnimation === 'function') window.updateAnimation();
};

// Preview rápido do preset (hover)
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      const preset = window.ANIME_PRESETS[btn.dataset.preset];
      if (preset) {
        window.createAnime(document.getElementById('anim-box-1'), preset);
      }
    });
    btn.addEventListener('mouseleave', () => {
      if (typeof window.updateAnimation === 'function') window.updateAnimation();
    });
    btn.addEventListener('click', () => {
      window.applyPreset(btn.dataset.preset);
    });
  });
});
