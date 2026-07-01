function FilterBar({ filter, setFilter }) {
  return (
    <div className="mb-4 d-flex gap-2 justify-content-center">
      <button
        className={`btn ${
          filter === "all" ? "btn-primary" : "btn-outline-primary"
        }`}
        onClick={() => setFilter("all")}
      >
        Todas
      </button>

      <button
        className={`btn ${
          filter === "pending" ? "btn-warning" : "btn-outline-warning"
        }`}
        onClick={() => setFilter("pending")}
      >
        Pendentes
      </button>

      <button
        className={`btn ${
          filter === "completed" ? "btn-success" : "btn-outline-success"
        }`}
        onClick={() => setFilter("completed")}
      >
        Concluídas
      </button>
    </div>
  );
}

export default FilterBar;
