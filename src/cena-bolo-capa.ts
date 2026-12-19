import {
  ACESFilmicToneMapping, DirectionalLight, Group, HemisphereLight,
  PerspectiveCamera, Scene, WebGLRenderer,
} from 'three';
import { criarModeloBolo } from './modelo-bolo-capa';

const volta = Math.PI * 2;
const limitar = (valor: number, minimo: number, maximo: number) => Math.min(maximo, Math.max(minimo, valor));

export function iniciarCenaBolo(tela: HTMLCanvasElement, poster: HTMLImageElement) {
  const palco = tela.parentElement;
  if (!palco) throw new Error('A tela do bolo precisa estar dentro da hero.');
  const cena = new Scene();
  const camera = new PerspectiveCamera(34, 1, .1, 50);
  const renderizador = new WebGLRenderer({ canvas: tela, alpha: true, antialias: true });
  renderizador.toneMapping = ACESFilmicToneMapping;
  renderizador.toneMappingExposure = 1.18;

  const luzPrincipal = new DirectionalLight('#fff5eb', 2.45);
  luzPrincipal.position.set(-3, 5, 4);
  const contraluz = new DirectionalLight('#ffd9e8', 1.35);
  contraluz.position.set(3, 2, -4);
  cena.add(new HemisphereLight('#fff5ef', '#d6a2b6', 1.9), luzPrincipal, contraluz);

  const bolo = criarModeloBolo(poster);
  const giro = bolo.grupo;
  const pose = new Group();
  pose.add(giro);
  cena.add(pose);

  let quadro = 0;
  let anterior = 0;
  let abertura = 0;
  let progresso = 0;
  let angulo = -.38;
  let velocidade = volta / 4;
  let visivel = true;
  let ponteiro: number | null = null;
  let xAnterior = 0;
  let ultimaArrastada = 0;

  function desenhar() {
    const entrada = 1 - (1 - limitar(abertura / .86, 0, 1)) ** 3;
    const escala = 1 - .15 * progresso;
    giro.rotation.y = angulo;
    pose.rotation.set(-.055 * progresso, 0, -.052 + .165 * progresso);
    pose.position.set(.23 * progresso, .19 + .39 * progresso - .8 * (1 - entrada), 0);
    pose.scale.setScalar(escala * (.93 + .07 * entrada));
    renderizador.render(cena, camera);
  }

  const ajustarTela = () => {
    const { clientWidth: largura, clientHeight: altura } = palco;
    if (!largura || !altura) return;

    camera.aspect = largura / altura;
    const distancia = Math.max(2.98, 3.32 / camera.aspect) / (2 * Math.tan(17 * Math.PI / 180));
    camera.position.set(0, distancia * .32, distancia * .9474);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    renderizador.setPixelRatio(Math.min(window.devicePixelRatio, 1.65));
    renderizador.setSize(largura, altura, false);
    desenhar();
  };

  function solicitarQuadro() {
    if (!quadro && visivel && !document.hidden) quadro = requestAnimationFrame(animar);
  }

  function suspender() {
    cancelAnimationFrame(quadro);
    quadro = 0;
    anterior = 0;
  }

  const animar = (agora: number) => {
    quadro = 0;
    const dt = anterior ? limitar((agora - anterior) / 1000, 0, .05) : 1 / 60;
    abertura += dt;
    anterior = agora;

    const meta = limitar((-palco.getBoundingClientRect().top + 32) / (palco.clientHeight * .78), 0, 1);
    progresso += (meta - progresso) * (1 - Math.exp(-7.5 * dt));

    if (ponteiro === null) {
      velocidade += (volta / 4 - velocidade) * (1 - Math.exp(-2.2 * dt));
      angulo += velocidade * dt;
    }
    angulo %= volta;
    desenhar();

    const emMovimento = ponteiro === null || abertura < .86
      || Math.abs(meta - progresso) > .002;
    if (emMovimento) solicitarQuadro();
    else anterior = 0;
  };

  function iniciarArraste(evento: PointerEvent) {
    if (ponteiro !== null || evento.button !== 0) return;
    ponteiro = evento.pointerId;
    xAnterior = evento.clientX;
    ultimaArrastada = evento.timeStamp;
    velocidade = 0;
    tela.setPointerCapture(ponteiro);
    tela.dataset.arrastando = 'true';
  }

  function arrastar(evento: PointerEvent) {
    if (evento.pointerId !== ponteiro) return;
    const deslocamento = (evento.clientX - xAnterior) * .012;
    const segundos = Math.max(.012, (evento.timeStamp - ultimaArrastada) / 1000);
    angulo += deslocamento;
    velocidade = limitar(deslocamento / segundos, -8, 8);
    ultimaArrastada = evento.timeStamp;
    xAnterior = evento.clientX;
    solicitarQuadro();
  }

  function terminarArraste(evento: PointerEvent) {
    if (evento.pointerId !== ponteiro) return;
    if (evento.type === 'pointercancel' || evento.timeStamp - ultimaArrastada > 110) velocidade = 0;
    ponteiro = null;
    delete tela.dataset.arrastando;
    solicitarQuadro();
  }

  function aoMudarVisibilidade() {
    if (document.hidden) suspender();
    else solicitarQuadro();
  }

  const observadorTamanho = new ResizeObserver(ajustarTela);
  observadorTamanho.observe(palco);
  const observadorVisibilidade = new IntersectionObserver(([entrada]) => {
    visivel = entrada.isIntersecting;
    if (visivel) solicitarQuadro();
    else suspender();
  });
  observadorVisibilidade.observe(palco);
  tela.addEventListener('pointerdown', iniciarArraste);
  tela.addEventListener('pointermove', arrastar);
  tela.addEventListener('pointerup', terminarArraste);
  tela.addEventListener('pointercancel', terminarArraste);
  tela.addEventListener('lostpointercapture', terminarArraste);
  window.addEventListener('scroll', solicitarQuadro, { passive: true });
  document.addEventListener('visibilitychange', aoMudarVisibilidade);
  ajustarTela();
  solicitarQuadro();

  return {
    descartar() {
      suspender();
      observadorTamanho.disconnect();
      observadorVisibilidade.disconnect();
      tela.removeEventListener('pointerdown', iniciarArraste);
      tela.removeEventListener('pointermove', arrastar);
      tela.removeEventListener('pointerup', terminarArraste);
      tela.removeEventListener('pointercancel', terminarArraste);
      tela.removeEventListener('lostpointercapture', terminarArraste);
      if (ponteiro !== null && tela.hasPointerCapture(ponteiro)) tela.releasePointerCapture(ponteiro);
      delete tela.dataset.arrastando;
      window.removeEventListener('scroll', solicitarQuadro);
      document.removeEventListener('visibilitychange', aoMudarVisibilidade);
      bolo.descartar();
      renderizador.dispose();
    },
  };
}
