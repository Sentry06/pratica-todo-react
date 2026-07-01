import { FaTasks, FaMoon, FaSun } from "react-icons/fa";

function Header({ darkMode, setDarkMode }) {
  return (
    <header className="mb-5">
      <div className="card shadow border-0">
        <div className="card-body text-center py-5">
          <div className="d-flex justify-content-end">
            <button
              className="btn btn-outline-secondary"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? <FaSun /> : <FaMoon />}
            </button>
          </div>

          <FaTasks size={60} className="text-primary mb-3" />

          <h1 className="display-4 fw-bold text-dark">TaskFlow</h1>

          <p className="text-muted fs-5 mb-0">
            Organize suas tarefas de forma simples e eficiente.
          </p>
        </div>
      </div>
    </header>
  );
}

export default Header;
