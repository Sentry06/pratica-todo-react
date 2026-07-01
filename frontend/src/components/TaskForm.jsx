import { useState } from "react";
import { adicionarTarefa } from "../services/api";

function TaskForm({ atualizarLista }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (title.trim() === "") {
      alert("Digite uma tarefa.");

      return;
    }

    await adicionarTarefa(title, description);

    setTitle("");
    setDescription("");

    atualizarLista();
  }

  return (
    <div className="card shadow border-0 mb-4">
      <div className="card-body">
        <h4 className="fw-bold mb-4">➕ Nova tarefa</h4>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="form-label fw-bold">Título</label>

            <input
              className="form-control"
              placeholder="Digite uma tarefa..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <div className="mb-4">
              <label className="form-label fw-bold">Descrição</label>

              <textarea
                className="form-control"
                rows="3"
                placeholder="Descrição da tarefa..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <button className="btn btn-primary btn-lg w-100">
              Adicionar tarefa
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;
