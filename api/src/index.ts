import express from "express";

const app = express();
const PORTA = 3000;

app.use(express.json());

app.get("/ping", (req, res) => {
    res.json({mensagem: "pong"});
});

app.listen(PORTA, () => {
    console.log(`API rodando em http://localhost:${PORTA}`);
});