import "./Header.css";

const LINKS = [
  { id: "home", label: "Inicio" },
  { id: "favorites", label: "Favoritos" },
  { id: "history", label: "Historial" },
];

function Header({ view, onChangeView }) {
  return (
    <header className="header">
      <div className="header-brand">
        <h1 className="header-title">Social Battery 🔋</h1>
        <p className="header-subtitle">¿Cuánta energía social te queda?</p>
      </div>

      <nav className="header-nav">
        {LINKS.map(({ id, label }) => (
          <button
            key={id}
            className={view === id ? "header-link active" : "header-link"}
            onClick={() => onChangeView(id)}
          >
            {label}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default Header;