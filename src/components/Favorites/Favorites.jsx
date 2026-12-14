import { RANGES } from "../../utils/batteryHelpers";
import "./Favorites.css";

function Favorites({ favorites, onRemove }) {
  if (favorites.length === 0) {
    return (
      <p className="favorites-empty">
        Aún no tienes planes favoritos. Guarda alguno desde Inicio.
      </p>
    );
  }

  return (
    <section className="favorites">
      <h2>Tus planes favoritos</h2>
      <ul className="favorites-list">
        {favorites.map((fav) => {
          const range = RANGES.find((r) => r.id === fav.range);
          return (
            <li
              key={fav.id}
              className="favorites-item"
              style={
                range
                  ? { borderColor: range.color, backgroundColor: `${range.color}33` }
                  : undefined
              }
            >
              <div className="favorites-info">
                <p className="favorites-mode">
                  {range?.emoji} {range?.label}
                </p>
                <p className="favorites-text">{fav.text}</p>
              </div>
              <button
                className="favorites-remove"
                onClick={() => onRemove(fav.id)}
                aria-label="Quitar de favoritos"
              >
                ✕
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default Favorites;