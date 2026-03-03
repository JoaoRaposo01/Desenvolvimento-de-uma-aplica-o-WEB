const express = require('express');

const host = '0.0.0.0';
const porta = 3000;

const server = express();

server.get('/', (requisicao, resposta) => {

    resposta.send(`
    <!DOCTYPE html>
<html lang="pt-br">
<head>
<meta charset="UTF-8">
<title>Cadastro de Aluno</title>

<style>
body {
    font-family: Arial, sans-serif;
    background-color: #f4f4f4;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
}

.container {
    background: white;
    padding: 25px;
    border-radius: 8px;
    width: 350px;
    box-shadow: 0 0 10px rgba(0,0,0,0.1);
}

h2 {
    text-align: center;
}

input, select {
    width: 100%;
    padding: 8px;
    margin: 8px 0;
}

button {
    width: 100%;
    padding: 10px;
    background-color: #007BFF;
    color: white;
    border: none;
    cursor: pointer;
}

button:hover {
    background-color: #0056b3;
}

.mensagem {
    margin-top: 10px;
    text-align: center;
    font-weight: bold;
}
</style>
</head>

<body>

<div class="container">
    <h2>Cadastro de Aluno</h2>

    <form id="formAluno" method="POST" action="/cadastro">

        <input type="text" name="nome" id="nome" placeholder="Nome completo" required>

        <input type="email" name="email" id="email" placeholder="Email" required>

        <input type="number" name="idade" id="idade" placeholder="Idade" required>

        <select name="curso" id="curso">
            <option value="">Selecione o curso</option>
            <option value="ADS">Análise e Desenvolvimento de Sistemas</option>
            <option value="Direito">Direito</option>
            <option value="Administração">Administração</option>
        </select>

        <button type="submit">Cadastrar</button>

        <div class="mensagem" id="mensagem"></div>

    </form>
</div>

<script>
document.getElementById("formAluno").addEventListener("submit", function(event) {

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let idade = document.getElementById("idade").value;
    let curso = document.getElementById("curso").value;
    let mensagem = document.getElementById("mensagem");

    if (nome === "" || email === "" || idade === "" || curso === "") {
        event.preventDefault();
        mensagem.style.color = "red";
        mensagem.textContent = "Preencha todos os campos!";
        return;
    }

    if (idade < 16) {
        event.preventDefault();
        mensagem.style.color = "red";
        mensagem.textContent = "Idade mínima é 16 anos.";
        return;
    }

    mensagem.style.color = "green";
    mensagem.textContent = "Dados enviados com sucesso!";
});
</script>

</body>
</html>
    `);

});

server.listen(porta, host, () => {
  console.log(`Servidor escutando em http://${host}:${porta}`);
});