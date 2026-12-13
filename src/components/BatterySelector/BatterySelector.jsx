import "./BatterySelector.css";

const LEVELS = [
  { value: 100, text: "¡Tengo energía para todo!" },
  { value: 75, text: "Me apetece hacer cosas." },
  { value: 50, text: "Algo tranquilo estaría bien." },
  { value: 25, text: "Necesito tranquilidad." },
  { value: 0, text: "No estoy para nadie." },
];

function BatterySelector({ level, onChange }) {
  return (
    <div className="selector">
      {LEVELS.map(({ value, text }) => (
        <button
          key={value}
          className={level === value ? "selector-btn selected" : "selector-btn"}
          onClick={() => onChange(value)}
        >
          {value}% · {text}
        </button>
      ))}
    </div>
  );
}

export default BatterySelector;