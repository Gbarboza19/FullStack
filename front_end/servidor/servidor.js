require("dotenv").config();
require("colors");
const http = require("http");
const path = require("path");
const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const porta = process.env.PORT || 3000;
const uri = process.env.MONGODB_URI;
const cliente = uri ? new MongoClient(uri) : null;

app.use(express.static(path.join(__dirname, "public")));

app.get("/inicio", function (requisicao, resposta) {
    resposta.redirect("/aula1/index.html");
});

app.post("/inicio", function (requisicao, resposta) {
    resposta.redirect("/aula1/index.html");
});

app.get("/cadastrar", function (requisicao, resposta) {
    const { nome, email, nascimento } = requisicao.query;
    console.log(nome, email, nascimento);
    resposta.send("Dados recebidos");
});

http.createServer(app).listen(porta, function () {
    console.log(`Servidor rodando em http://localhost:${porta}`.rainbow);
    if (!cliente) console.log("MONGODB_URI não definida: servidor sem banco de dados");
});
