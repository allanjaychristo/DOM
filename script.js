document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;

  const focoBt = document.querySelector('.app__card-button--foco');
  const curtoBt = document.querySelector('.app__card-button--curto');
  const longoBt = document.querySelector('.app__card-button--longo');
  const botoes = [focoBt, curtoBt, longoBt];

  const timerEl = document.getElementById('timer');
  const startPauseBtn = document.getElementById('start-pause');
  const startPauseIcon = document.getElementById('start-pause-icon');
  const startPauseLabel = startPauseBtn.querySelector('span');
  const resetBtn = document.getElementById('reset');

  const duracoes = {
    'foco': 30 * 60,
    'descanso-curto': 10 * 60,
    'descanso-longo': 15 * 60
  };

  let contextoAtual = 'foco';
  let restante = duracoes[contextoAtual];
  let intervalo = null;
  let rodando = false;

  const formatar = (seg) => {
    const m = Math.floor(seg / 60).toString().padStart(2, '0');
    const s = (seg % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const render = () => {
    timerEl.textContent = formatar(restante);
  };

  const trocarIcone = (estado) => {
    if (estado === 'play') {
      startPauseIcon.src = './img/play-removebg-preview.png'; // ✅ CORRETO
      startPauseIcon.alt = 'Começar';
      startPauseLabel.textContent = 'Começar';
    } else {
      startPauseIcon.src = './img/png-transparent-pause-logo-computer-icons-button-media-player-pause-button-rectangle-black-internet-thumbnail-removebg-preview.png';
      startPauseIcon.alt = 'Pausar';
      startPauseLabel.textContent = 'Pausar';
    }
  };

  const pausar = () => {
    rodando = false;
    clearInterval(intervalo);
    intervalo = null;
    trocarIcone('play');
  };

  const tick = () => {
    if (restante > 0) {
      restante -= 1;
      render();
      return;
    }
    pausar();
  };

  const iniciar = () => {
    if (rodando) return;
    rodando = true;
    trocarIcone('pause');
    intervalo = setInterval(tick, 1000);
  };

  const setContexto = (novo) => {
    html.setAttribute('data-contexto', novo);

    botoes.forEach(b => b.classList.remove('active'));
    if (novo === 'foco') focoBt.classList.add('active');
    if (novo === 'descanso-curto') curtoBt.classList.add('active');
    if (novo === 'descanso-longo') longoBt.classList.add('active');

    pausar();
    contextoAtual = novo;
    restante = duracoes[novo];
    render();
  };

  const resetar = () => {
    pausar();
    restante = duracoes[contextoAtual];
    render();
  };

  focoBt.addEventListener('click', () => setContexto('foco'));
  curtoBt.addEventListener('click', () => setContexto('descanso-curto'));
  longoBt.addEventListener('click', () => setContexto('descanso-longo'));

  startPauseBtn.addEventListener('click', () => {
    if (rodando) pausar();
    else iniciar();
  });

  resetBtn.addEventListener('click', resetar);

  render();
});
