import { FaTasks, FaClock, FaCheckCircle } from "react-icons/fa";

function Dashboard({ tasks }) {
  const total = tasks.length;

  const completed = tasks.filter((task) => task.completed).length;

  const pending = total - completed;

  return (
    <div className="row mb-4">
      <div className="col-md-4 mb-3">
        <div className="card shadow border-0 h-100">
          <div className="card-body py-4">
            <FaTasks size={35} className="text-primary mb-2" />

            <h2 className="display-4 fw-bold text-dark">{total}</h2>

            <p className="text-muted mb-0">Total de tarefas</p>
          </div>
        </div>
      </div>

      <div className="col-md-4 mb-3">
        <div className="card shadow border-0 text-center h-100">
          <div className="card-body">
            <FaClock size={35} className="text-warning mb-2" />

            <h2 className="display-4 fw-bold text-warning">{pending}</h2>

            <p className="text-muted mb-0">Pendentes</p>
          </div>
        </div>
      </div>

      <div className="col-md-4 mb-3">
        <div className="card shadow border-0 text-center h-100">
          <div className="card-body">
            <FaCheckCircle size={35} className="text-success mb-2" />

            <h2 className="display-4 fw-bold text-success">{completed}</h2>

            <p className="text-muted mb-0">Concluídas</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
