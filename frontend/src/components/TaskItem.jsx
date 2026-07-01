import {
  FaCheck,
  FaEdit,
  FaTrash,
  FaClock,
  FaCheckCircle,
} from "react-icons/fa";

function TaskItem({ task, onDelete, onToggle, onEdit }) {
  return (
    <div
      className="card shadow border-0 mb-3"
      style={{
        transition: "0.25s",
      }}
    >
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <h4
              className="fw-bold mb-3"
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                color: task.completed ? "gray" : "inherit",
              }}
            >
              {task.title}
            </h4>

            {task.description?.trim() && (
              <div
                className="mt-3 mb-3 p-3 rounded"
                style={{
                  backgroundColor: "#f8f9fa",
                  borderLeft: "4px solid #000000",
                }}
              >
                <p className="mb-0">
                  {task.description?.trim() || "Sem descrição"}
                </p>
              </div>
            )}

            <span
              className={`badge ${
                task.completed ? "bg-success" : "bg-warning text-dark"
              }`}
            >
              {task.completed ? (
                <>
                  <FaCheckCircle className="me-1" />
                  Concluída
                </>
              ) : (
                <>
                  <FaClock className="me-1" />
                  Pendente
                </>
              )}
            </span>
          </div>
        </div>

        <hr />

        <div className="d-flex gap-2 mt-3 flex-wrap">
          <button
            className={`btn ${
              task.completed ? "btn-outline-secondary" : "btn-outline-success"
            }`}
            onClick={() => onToggle(task)}
          >
            <FaCheck className="me-2" />

            {task.completed ? "Desfazer" : "Concluir"}
          </button>

          <button
            className="btn btn-outline-success"
            onClick={() => onEdit(task)}
          >
            <FaEdit className="me-2" />
            Editar
          </button>

          <button
            className="btn btn-outline-danger"
            onClick={() => onDelete(task.id)}
          >
            <FaTrash className="me-2" />
            Excluir
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskItem;
