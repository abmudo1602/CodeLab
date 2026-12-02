const express = require('express');
const app = express();
app.use(express.json());

const tarefas = [];

app.post('/tarefas', (req, res) => {
  try {
    const corpo = req.body || {};
    const titulo = corpo.titulo;

    if (typeof titulo !== 'string' || titulo.trim().length === 0) {
      return res.status(400).json({ error: 'título é obrigatório e precisa ser um texto' });
    }

    const novaTarefa = { id: tarefas.length + 1, titulo: titulo.trim(), concluida: false };
    tarefas.push(novaTarefa);
    res.status(201).json(novaTarefa);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ error: 'erro interno no servidor' });
  }
});

app.get('/tarefas', (req, res) => {
  res.status(200).json(tarefas);
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});