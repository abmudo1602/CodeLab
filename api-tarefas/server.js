// CommonJS
const express = require('express');
const app = express();
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

app.get('/', (req, res) => {
  res.send('GET request para a homepage');
});

app.post('/usuarios', (req, res) => {
  res.json({ mensagem: 'Usuário criado com sucesso!' });
});

app.get('/usuarios', (req, res) => {
  res.send({ mensagem: 'Usuário criado com sucesso!' });
});

app.get('/tarefas', (req, res) => {
  res.send('Listando todas as tarefas...');
});

app.post('/tarefas', (req, res) => {
  res.send('Criando uma nova tarefa...');
});

app.put('/tarefas/:id', (req, res) => {
  res.send('Atualizando a tarefa...');
});

app.delete('/tarefas/:id', (req, res) => {
  res.send('Removendo a tarefa...');
});

app.get('/tarefas/:id', (req, res) => {
  const taskId = req.params.id;
  console.log('ID da tarefa:', taskId);
  res.send(`Você pediu a tarefa ${taskId}`);
});
// GET /tarefas/42
// console mostra: ID da tarefa: 42

app.get('/tarefas', (req, res) => {
  const statusFiltro = req.query.status;
  console.log('Filtro de status:', statusFiltro);
  res.json({ status: statusFiltro || 'todos' });
});
// GET /tarefas?status=feita
// console mostra: Filtro de status: feita

app.use(express.json());

app.post('/tarefas', (req, res) => {
  const { titulo } = req.body;
  if (!titulo) {
    return res.status(400).json({ error: 'O título é obrigatório' });
  }
  const novaTarefa = { id: 3, titulo, feita: false };
  res.status(201).json(novaTarefa);
});