import { useEffect, useState } from "react";

import Header from "./components/Header";
import TaskForm from "./components/TaskForm";

import { listarTarefas } from "./services/api";
import TaskList from "./components/TaskList";
import { excluirTarefa } from "./services/api";
import { atualizarTarefa } from "./services/api";
import Dashboard from "./components/Dashboard";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import SortBar from "./components/SortBar";

function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("recent");
  const [darkMode, setDarkMode] = useState(false);

  async function carregarTarefas() {
    const dados = await listarTarefas();

    setTasks(dados);
  }

  useEffect(() => {
    carregarTarefas();
  }, []);

  async function deletarTarefa(id) {
    const confirmar = window.confirm("Deseja realmente excluir esta tarefa?");

    if (!confirmar) return;

    await excluirTarefa(id);

    carregarTarefas();
  }

  async function alternarStatus(task) {
    await atualizarTarefa(task.id, {
      completed: !task.completed,
    });

    carregarTarefas();
  }

  async function editarTarefa(task) {
    const novoTitulo = window.prompt("Digite o novo título:", task.title);

    if (novoTitulo === null) return;

    if (novoTitulo.trim() === "") {
      alert("O título não pode ficar vazio.");

      return;
    }

    await atualizarTarefa(task.id, {
      title: novoTitulo,
    });

    carregarTarefas();
  }

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    if (filter === "pending") {
      return matchesSearch && !task.completed;
    }

    if (filter === "completed") {
      return matchesSearch && task.completed;
    }

    return matchesSearch;
  });

  const sortedTasks = [...filteredTasks];

  switch (sortBy) {
    case "recent":
      sortedTasks.sort((a, b) => b.id - a.id);

      break;

    case "oldest":
      sortedTasks.sort((a, b) => a.id - b.id);

      break;

    case "az":
      sortedTasks.sort((a, b) => a.title.localeCompare(b.title));

      break;

    case "za":
      sortedTasks.sort((a, b) => b.title.localeCompare(a.title));

      break;

    default:
      break;
  }

  return (
    <div
      className={darkMode ? "container py-5 dark-mode" : "container py-5"}
      style={{
        minHeight: "100vh",
      }}
    >
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className="row justify-content-center">
        <div className="col-lg-9">
          <TaskForm atualizarLista={carregarTarefas} />
        </div>
      </div>
      <Dashboard tasks={tasks} />
      <SearchBar search={search} setSearch={setSearch} />
      <FilterBar filter={filter} setFilter={setFilter} />
      <SortBar sortBy={sortBy} setSortBy={setSortBy} />
      <hr />
      <h3 className="Tarefas">Tarefas cadastradas</h3>
      <p className="Total">Total: {filteredTasks.length}</p>
      <TaskList
        tasks={sortedTasks}
        onDelete={deletarTarefa}
        onToggle={alternarStatus}
        onEdit={editarTarefa}
      />
    </div>
  );
}

export default App;
