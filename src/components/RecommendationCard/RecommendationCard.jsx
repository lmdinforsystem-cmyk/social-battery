import "./RecommendationCard.css";

function RecommendationCard({
  level,
  range,
  plan,
  loading,
  error,
  onNext,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <section
      className="recommendation"
      style={{ borderColor: range.color }}
    >
      <img
        className="recommendation-img"
        src={`/images/${range.id}.jpg`}
        alt={`Imagen del ${range.label}`}
        onError={(e) => (e.currentTarget.style.display = "none")}
      />

      <p className="recommendation-level">Tu batería social está al {level}%</p>
      <h3 className="recommendation-mode">
        {range.emoji} {range.label} activado
      </h3>

      {loading && <p>Cargando planes...</p>}

      {error && (
        <p className="recommendation-error">
          No se pudieron cargar los planes. ¿Está encendido el servidor (npm run server)?
        </p>
      )}

      {plan && (
        <>
          <p className="recommendation-intro">Tu plan recomendado:</p>
          <blockquote className="recommendation-text">«{plan.text}»</blockquote>
          <div className="recommendation-actions">
            <button className="recommendation-btn" onClick={onNext}>
              Dame otra recomendación
            </button>
            <button
              className={isFavorite ? "recommendation-fav active" : "recommendation-fav"}
              onClick={onToggleFavorite}
              aria-pressed={isFavorite}
            >
              {isFavorite ? "♥ Guardado" : "♡ Guardar en favoritos"}
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default RecommendationCard;