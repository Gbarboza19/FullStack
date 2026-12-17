# FullStack

Atividades e projetos da disciplina de desenvolvimento full stack, da FEI, feitos com HTML, CSS, JavaScript e Node.js.

## Robô Saltador

Jogo de navegador feito com JavaScript puro e Canvas. O robô precisa pular as caixas, a velocidade aumenta com o tempo e o recorde fica salvo no navegador.

Para jogar, abra o arquivo `PROJETO_JOGO/index.html`. Use a tecla Espaço ou toque no jogo para pular.

## Estrutura

| Pasta | Conteúdo |
|---|---|
| `PROJETO_JOGO` | Jogo Robô Saltador |
| `front_end/servidor` | Servidor em Node.js e Express com as páginas feitas nas aulas |
| `servidor` | Primeira versão do servidor |

## Como executar o servidor

É preciso ter o [Node.js](https://nodejs.org) 18 ou mais recente.

```bash
cd front_end/servidor
npm install
npm start
```

Depois, acesse `http://localhost:3000`.

A conexão com o MongoDB é opcional. Para configurá-la, copie `.env.example` para `.env` e preencha com os seus dados. O arquivo `.env` não é enviado ao GitHub.
