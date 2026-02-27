export default function Score({ score, best, muted, onToggleMute, onExit }) {
  return (
    <div className="hud">
      <div className="hud-left">
        <button className="hud-btn" onClick={onExit} title="Volver">
          ← Menú
        </button>
      </div>

      <div className="hud-right">
        <div className="score">
          <span className="score-label">Puntos</span> <b>{score}</b>
        </div>
        <div className="best">
          <span className="score-label">Récord</span> <b>{best}</b>
        </div>
        <button className="hud-btn" onClick={onToggleMute} title="Sonido">
          {muted ? "🔇" : "🔊"}
        </button>
      </div>
    </div>
  );
}


