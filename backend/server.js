const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let tasks = [
  {
    id: 1,
    title: "Estudar React",
    description: "Estudar React para o projeto final",
    completed: false,
  },
];

let nextId = 2;

app.get("/", (req, res) => {
  res.send("API Todo App funcionando!");
});

// Listar todas as tarefas
app.get("/api/tasks", (req, res) => {
    res.json(tasks);
});

// Buscar tarefa por ID
app.get("/api/tasks/:id", (req, res) => {

  const id = Number(req.params.id);

  const task = tasks.find(task => task.id === id);

  if (!task) {
    return res.status(404).json({
      message: "Tarefa não encontrada"
    })
  }
  
  res.json(task);
});

//Criar nova tarefa
app.post("/api/tasks", (req, res) => {

  const { title, description } = req.body;

  if(!title) {
    return res.status(400).json({
      message: "O título da tarefa é obrigatório"
    });
  }

  const newTask = {
    id: nextId++,
    title,
    description: description || "",
    completed: false,
  };

  tasks.push(newTask);

  res.status(201).json(newTask);

});

// Atualizar tarefa existente
app.put("/api/tasks/:id", (req, res) => {
  
  const id = Number(req.params.id);

  const { title, description, completed } = req.body;

  const task = tasks.find(task => task.id === id);

  if (!task) {
    return res.status(404).json({
      message: "Tarefa não encontrada"
    });
  }

  if (title !== undefined) {
    task.title = title;
  }

  if (description !== undefined) {
    task.description = description;
  }

  if (completed !== undefined) {
    task.completed = completed;
  }

  res.json(task);
});

// Deletar tarefa
app.delete("/api/tasks/:id", (req, res) => {

  const id = Number(req.params.id);

  const taskExists = tasks.some(task => task.id === id);

  if (!taskExists) {
    return res.status(404).json({
      message: "Tarefa não encontrada"
    });
  }

  tasks = tasks.filter(task => task.id !== id);

  res.json({
    message: "Tarefa removida com sucesso"
  });

});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});