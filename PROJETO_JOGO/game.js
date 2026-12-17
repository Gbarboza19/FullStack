const canvas = document.getElementById("telaJogo");
const ctx = canvas.getContext("2d");
const botaoIniciar = document.getElementById("botaoIniciar");
const botaoReiniciar = document.getElementById("botaoReiniciar");

const gravidade = 0.35;
const forcaPulo = -13;
const alturaChao = 90;
const topoChao = canvas.height - alturaChao;

const robo = {
  x: 50,
  y: topoChao - 48,
  largura: 40,
  altura: 48,
  pulando: false
};

let caixas = [];
let quadro = 0;
let velocidadeVertical = 0;
let velocidadeJogo = 1.8;
let pontuacao = 0;
let recorde = Number(localStorage.getItem("recorde")) || 0;
let jogoRodando = false;

function desenharFundo() {
  ctx.fillStyle = "#aee3ff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#ffd94d";
  ctx.beginPath();
  ctx.arc(560, 60, 28, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#8fc9a3";
  ctx.beginPath();
  ctx.arc(140, 330, 130, 0, Math.PI * 2);
  ctx.arc(400, 350, 170, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#6b7a8f";
  ctx.fillRect(0, topoChao, canvas.width, alturaChao);
  ctx.fillStyle = "#4b586b";
  ctx.fillRect(0, topoChao, canvas.width, 8);
}

function desenharRobo() {
  const { x, y } = robo;

  ctx.fillStyle = "#333";
  ctx.fillRect(x + 19, y, 2, 8);
  ctx.fillRect(x + 8, y + 40, 8, 8);
  ctx.fillRect(x + 24, y + 40, 8, 8);

  ctx.fillStyle = "#f28c28";
  ctx.fillRect(x + 6, y + 6, 28, 18);
  ctx.fillStyle = "#2a9d8f";
  ctx.fillRect(x, y + 24, 40, 17);

  ctx.fillStyle = "white";
  ctx.fillRect(x + 12, y + 11, 6, 7);
  ctx.fillRect(x + 23, y + 11, 6, 7);
}

function desenharCaixas() {
  caixas.forEach((caixa) => {
    ctx.fillStyle = "#a9713f";
    ctx.fillRect(caixa.x, caixa.y, caixa.largura, caixa.altura);
    ctx.strokeStyle = "#5c3a1c";
    ctx.lineWidth = 2;
    ctx.strokeRect(caixa.x + 1, caixa.y + 1, caixa.largura - 2, caixa.altura - 2);
  });
}

function desenharPlacar() {
  ctx.fillStyle = "black";
  ctx.font = "20px Arial";
  ctx.fillText("Pontuação: " + pontuacao, 10, 25);
  ctx.fillText("Recorde: " + recorde, 10, 50);
}

function desenharTudo() {
  desenharFundo();
  desenharCaixas();
  desenharRobo();
  desenharPlacar();
}

function criarCaixa() {
  const altura = 30 + Math.random() * 40;
  caixas.push({
    x: canvas.width,
    y: topoChao - altura,
    largura: 24,
    altura: altura,
    passou: false
  });
}

function bateu(a, b) {
  return (
    a.x < b.x + b.largura &&
    a.x + a.largura > b.x &&
    a.y < b.y + b.altura &&
    a.y + a.altura > b.y
  );
}

function pular() {
  if (jogoRodando && !robo.pulando) {
    velocidadeVertical = forcaPulo;
    robo.pulando = true;
  }
}

function moverRobo() {
  velocidadeVertical += gravidade;
  robo.y += velocidadeVertical;

  if (robo.y + robo.altura > topoChao) {
    robo.y = topoChao - robo.altura;
    velocidadeVertical = 0;
    robo.pulando = false;
  }
}

function moverCaixas() {
  caixas.forEach((caixa) => {
    caixa.x -= velocidadeJogo;

    if (!caixa.passou && caixa.x + caixa.largura < robo.x) {
      pontuacao++;
      caixa.passou = true;
    }
  });

  caixas = caixas.filter((caixa) => caixa.x + caixa.largura > 0);
}

function terminarJogo() {
  jogoRodando = false;

  if (pontuacao > recorde) {
    recorde = pontuacao;
    localStorage.setItem("recorde", recorde);
  }

  botaoReiniciar.classList.remove("escondido");
}

function animar() {
  quadro++;
  if (quadro % 120 === 0) criarCaixa();
  if (quadro % 300 === 0) velocidadeJogo += 0.2;

  moverRobo();
  moverCaixas();

  if (caixas.some((caixa) => bateu(robo, caixa))) {
    terminarJogo();
  }

  desenharTudo();

  if (jogoRodando) requestAnimationFrame(animar);
}

function iniciarJogo() {
  robo.y = topoChao - robo.altura;
  robo.pulando = false;
  velocidadeVertical = 0;
  velocidadeJogo = 1.8;
  caixas = [];
  quadro = 0;
  pontuacao = 0;
  jogoRodando = true;

  botaoIniciar.classList.add("escondido");
  botaoReiniciar.classList.add("escondido");
  requestAnimationFrame(animar);
}

document.addEventListener("keydown", (evento) => {
  if (evento.code === "Space" && jogoRodando) {
    evento.preventDefault();
    pular();
  }
});

canvas.addEventListener("pointerdown", pular);
botaoIniciar.addEventListener("click", iniciarJogo);
botaoReiniciar.addEventListener("click", iniciarJogo);

desenharTudo();
