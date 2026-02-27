export default function CharacterSelect({ onSelect }) {
  const characters = [
    { id: 1, name: "Ant Verde", color: "#22c55e" },
    { id: 2, name: "Ant Azul", color: "#3b82f6" },
    { id: 3, name: "Ant Rojo", color: "#ef4444" },
  ];

  return (
    <div className="menu">
      <div className="menu-card">
        <h1 className="menu-title">Ant-Go</h1>
        <p className="menu-subtitle">Selecciona tu personaje</p>
        <div className="menu-grid">
          {characters.map((char) => (
            <button
              key={char.id}
              className="char-btn"
              style={{ "--char": char.color }}
              onClick={() => onSelect(char)}
            >
              <span className="char-dot" />
              {char.name}
            </button>
          ))}
        </div>
        <p className="menu-hint">
          PC: <b>Espacio</b> / <b>↑</b> para saltar · Móvil: <b>tap</b>
        </p>
      </div>
    </div>
  );
}


