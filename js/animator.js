// Cria e retorna uma instância Anime.js para o elemento alvo
window.createAnime = function(targets, config) {
  // Ajusta loop para infinito se necessário
  let loopVal = config.loop ? (config.infinite ? true : 1) : false;
  // Stagger
  let staggerObj = undefined;
  if (Array.isArray(targets) && targets.length > 1) {
    staggerObj = anime.stagger(Number(config.staggerDelay) || 80, {
      direction: config.staggerDirection || 'normal',
      start: 0
    });
  }
  // Remove propriedades não usadas pelo Anime.js
  const animeConfig = {
    targets: targets,
    translateX: config.translateX || 0,
    translateY: config.translateY || 0,
    translateZ: config.translateZ || 0,
    scale: config.scale || 1,
    scaleX: config.scaleX || 1,
    scaleY: config.scaleY || 1,
    rotate: config.rotate || 0,
    rotateX: config.rotateX || 0,
    rotateY: config.rotateY || 0,
    rotateZ: config.rotateZ || 0,
    opacity: config.opacity ?? 1,
    backgroundColor: config.backgroundColor,
    color: config.color,
    borderColor: config.borderColor,
    duration: config.duration || 1000,
    delay: staggerObj || (config.delay || 0),
    easing: config.easing || 'linear',
    direction: config.direction || 'normal',
    loop: loopVal,
    autoplay: config.autoplay !== false,
    update: function(anim) {
      if (Array.isArray(targets)) {
        targets.forEach(t => {
          if (config.backgroundColor) t.style.background = config.backgroundColor;
          if (config.color) t.style.color = config.color;
          if (config.borderColor) t.style.borderColor = config.borderColor;
        });
      } else {
        if (config.backgroundColor) targets.style.background = config.backgroundColor;
        if (config.color) targets.style.color = config.color;
        if (config.borderColor) targets.style.borderColor = config.borderColor;
      }
    }
  };
  return anime(animeConfig);
};

// Gera o código Anime.js correspondente à configuração
window.generateAnimeCode = function(config) {
  let props = [];
  const add = (k, v) => {
    if (typeof v === 'string') props.push(`  ${k}: '${v}'`);
    else props.push(`  ${k}: ${v}`);
  };
  add('targets', '.anim-box');
  ['translateX','translateY','translateZ','scale','scaleX','scaleY','rotate','rotateX','rotateY','rotateZ','opacity','backgroundColor','color','borderColor','duration','easing','direction'].forEach(k => {
    if (config[k] !== undefined && config[k] !== '' && config[k] !== 1 && config[k] !== 0) add(k, config[k]);
  });
  // Stagger
  if (config.elementsCount > 1) {
    add('delay', `anime.stagger(${config.staggerDelay || 80}, { direction: '${config.staggerDirection || 'normal'}' })`);
  } else if (config.delay) {
    add('delay', config.delay);
  }
  if (config.loop) add('loop', config.infinite ? 'true' : '1');
  if (config.autoplay === false) add('autoplay', 'false');
  return `anime({\n${props.join(',\n')}\n});`;
};
