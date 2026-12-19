import {
  BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Group,
  LatheGeometry, Mesh, MeshStandardMaterial, RepeatWrapping, SphereGeometry,
  TubeGeometry, Vector2, Vector3,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const volta = Math.PI * 2;
const raio = 1.13;

function fitaConcha(largura: number, altura: number, profundidade: number) {
  const passos = 18;
  const lados = 36;
  const pontos: number[] = [];
  const indices: number[] = [];

  for (let passo = 0; passo <= passos; passo++) {
    const t = passo / passos;
    const perfil = .04 + .96 * Math.sin(Math.PI * t) ** .56 * (1.2 - .4 * t);
    for (let lado = 0; lado <= lados; lado++) {
      const a = lado / lados * volta;
      const relevo = perfil * (1 + .2 * Math.cos(7 * a + 3.2 * t));
      pontos.push(
        largura * (t - .5),
        altura * (Math.cos(a) * relevo + .42 * Math.sin(Math.PI * t)),
        profundidade * Math.sin(a) * relevo,
      );
      if (passo === passos || lado === lados) continue;
      const i = passo * (lados + 1) + lado;
      indices.push(i, i + 1, i + lados + 1, i + 1, i + lados + 2, i + lados + 1);
    }
  }

  const geometria = new BufferGeometry();
  geometria.setAttribute('position', new BufferAttribute(new Float32Array(pontos), 3));
  geometria.setIndex(indices);
  geometria.computeVertexNormals();
  return geometria;
}

function tubo(pontos: Vector3[], espessura: number) {
  return new TubeGeometry(new CatmullRomCurve3(pontos), pontos.length * 2, espessura, 7, false);
}

function pontoCircular(angulo: number, r: number, y: number) {
  return new Vector3(r * Math.sin(angulo), y, r * Math.cos(angulo));
}

// Projeta o relevo sutil de um trecho de cobertura da imagem original sobre o corpo do bolo.
function texturaCobertura(imagem: HTMLImageElement) {
  if (!imagem.complete || !imagem.naturalWidth) return null;

  const recorte = document.createElement('canvas');
  recorte.width = recorte.height = 64;
  const pincel = recorte.getContext('2d');
  if (!pincel) return null;
  const escala = imagem.naturalWidth / 1254;
  pincel.drawImage(imagem, 524 * escala, 1016 * escala, 192 * escala, 64 * escala, 0, 0, 64, 64);

  // Espelhar as bordas permite repetir o recorte sem uma emenda no cilindro.
  const ladrilho = document.createElement('canvas');
  ladrilho.width = ladrilho.height = 128;
  const contexto = ladrilho.getContext('2d');
  if (!contexto) return null;
  for (const x of [0, 64]) {
    for (const y of [0, 64]) {
      contexto.setTransform(x ? -1 : 1, 0, 0, y ? -1 : 1, x * 2, y * 2);
      contexto.drawImage(recorte, 0, 0);
    }
  }
  const textura = new CanvasTexture(ladrilho);
  textura.wrapS = textura.wrapT = RepeatWrapping;
  textura.repeat.set(5, 2);
  return textura;
}

export function criarModeloBolo(imagem: HTMLImageElement) {
  const textura = texturaCobertura(imagem);
  const corpo = new MeshStandardMaterial({ color: '#f3d8b3', roughness: .9, bumpMap: textura, bumpScale: .018 });
  const creme = new MeshStandardMaterial({ color: '#ffe7c2', roughness: .8 });
  const rosa = new MeshStandardMaterial({ color: '#e9a19d', roughness: .78 });
  const cereja = new MeshStandardMaterial({ color: '#a9182f', roughness: .22 });
  const cabo = new MeshStandardMaterial({ color: '#71152b', roughness: .47 });
  const materiais = [corpo, creme, rosa, cereja, cabo];

  const base = new LatheGeometry([
    [0, -.75], [1.01, -.75], [1.10, -.735], [1.135, -.69], [1.15, -.59],
    [1.145, -.36], [1.138, -.04], [1.14, .22], [1.13, .39], [1.105, .44],
    [1.06, .463], [.94, .47], [.74, .468], [.49, .476], [.23, .47], [0, .473],
  ].map(([x, y]) => new Vector2(x, y)), 96);
  const grupo = new Group();
  grupo.add(new Mesh(base, corpo));

  const conchas: BufferGeometry[] = [];
  const enfeitesRosa: BufferGeometry[] = [];
  const frutas: BufferGeometry[] = [];
  const cabos: BufferGeometry[] = [];
  const conchaCima = fitaConcha(.247, .105, .091);
  const conchaBaixo = fitaConcha(.24, .112, .09);
  const flor = fitaConcha(.22, .077, .085).rotateZ(Math.PI * .48);

  for (let i = 0; i < 38; i++) {
    const a = i / 38 * volta;
    conchas.push(conchaCima.clone().rotateZ(-.36).translate(0, .465, 1.05).rotateY(a));
    conchas.push(conchaBaixo.clone().rotateZ(-.44).translate(0, -.655, 1.125).rotateY(-a));
  }

  for (let i = 0; i < 10; i++) {
    const a = i / 10 * volta;
    conchas.push(flor.clone().translate(0, .19, raio + .012).rotateY(a));
    enfeitesRosa.push(new SphereGeometry(.048, 16, 10).scale(1, .87, .54).translate(0, .074, raio + .076).rotateY(a));
    for (let fio = 0; fio < 3; fio++) {
      const pontos = Array.from({ length: 14 }, (_, j) => {
        const t = j / 13;
        const queda = Math.sin(Math.PI * t) ** 1.13;
        return pontoCircular(a + t * volta / 10, raio + .024 + .008 * fio, .075 - (.16 + fio * .052) * queda);
      });
      conchas.push(tubo(pontos, .024));
    }
  }

  for (let i = 0; i < 2; i++) {
    const pontos = Array.from({ length: 145 }, (_, j) => {
      const a = j / 144 * volta;
      return pontoCircular(a, raio + .01, (i === 0 ? .365 : -.539) + .023 * Math.cos(a * 19));
    });
    enfeitesRosa.push(new TubeGeometry(new CatmullRomCurve3(pontos.slice(0, -1), true), 228, .024, 8, true));
  }

  for (let i = 0; i < 5; i++) {
    const a = i / 5 * volta;
    const apoio = pontoCircular(a, .84 + .027 * Math.sin(i), .494);
    const voltaCreme = Array.from({ length: 41 }, (_, j) => {
      const t = j / 40;
      const r = .19 - .084 * t;
      const angulo = volta * (1.85 * t + .125);
      return new Vector3(apoio.x + r * Math.cos(angulo), apoio.y + .11 * t, apoio.z + r * Math.sin(angulo));
    });
    conchas.push(tubo(voltaCreme, .045));
    const fruta = new SphereGeometry(.128, 32, 22);
    const posicoes = fruta.attributes.position;
    for (let j = 0; j < posicoes.count; j++) {
      const x = posicoes.getX(j);
      const y = posicoes.getY(j);
      const z = posicoes.getZ(j);
      const covinha = y > .09 ? .025 * (y - .09) / .038 : 0;
      posicoes.setXYZ(j, x * 1.05, y * .94 - covinha, z);
    }
    fruta.computeVertexNormals();
    frutas.push(fruta.translate(apoio.x, .694, apoio.z));

    const lado = i % 2 === 0 ? 1 : -1;
    const altura = 1.035 + .055 * Math.sin(i * 2.1);
    const ponta = new Vector3(apoio.x + .22 * lado, altura, apoio.z - .047);
    cabos.push(tubo([
      new Vector3(apoio.x, .783, apoio.z),
      new Vector3(apoio.x + .045 * lado, .864, apoio.z - .018),
      new Vector3(apoio.x + .11 * lado, altura - .055, apoio.z - .035),
      ponta,
    ], .011));
    cabos.push(new SphereGeometry(.014, 10, 7).translate(ponta.x, ponta.y, ponta.z));
  }

  for (const [pecas, material] of [
    [conchas, creme], [enfeitesRosa, rosa], [frutas, cereja], [cabos, cabo],
  ] as const) {
    // As peças têm UVs diferentes. O material delas usa apenas a geometria e a luz.
    pecas.forEach(peca => peca.deleteAttribute('uv'));
    const malha = mergeGeometries(pecas);
    if (malha) grupo.add(new Mesh(malha, material));
    pecas.forEach(peca => peca.dispose());
  }
  [conchaCima, conchaBaixo, flor].forEach(geometria => geometria.dispose());

  return {
    grupo,
    descartar() {
      grupo.children.forEach(objeto => {
        if (objeto instanceof Mesh) objeto.geometry.dispose();
      });
      materiais.forEach(material => material.dispose());
      textura?.dispose();
    },
  };
}
