import { getRange } from "../../utils/batteryHelpers";
import { formatDate } from "../../utils/dateHelpers";
import "./History.css";

function History({ history, onClear }) {
  if (history.length === 0) {
    return (
      <p className="history-empty">
        Aún no hay registros. Elige tu nivel de batería en Inicio.
      </p>
    );
  }

  const sorted = [...history].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section className="history">
      <h2>Tu historial</h2>
      <ul className="history-list">
        {sorted.map((entry) => {
          const range = getRange(entry.level);
          return (
            <li key={entry.date} className="history-item">
              <div className="history-info">
                <p className="history-date">{formatDate(entry.date)}</p>
                <p className="history-mode">
                  {range.emoji} {range.label}
                </p>
              </div>
              <div
                className="history-level"
                style={{ backgroundColor: range.color }}
              >
                {entry.level}%
              </div>
            </li>
          );
        })}
      </ul>
      <button className="history-clear" onClick={onClear}>
        Borrar historial
      </button>
    </section>
  );
}

export default History;