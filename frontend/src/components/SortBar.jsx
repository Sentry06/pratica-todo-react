function SortBar({ sortBy, setSortBy }) {
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <label className="form-label fw-bold">Ordenar por</label>

        <select
          className="form-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="recent">Mais recentes</option>

          <option value="oldest">Mais antigas</option>

          <option value="az">A → Z</option>

          <option value="za">Z → A</option>
        </select>
      </div>
    </div>
  );
}

export default SortBar;
