import { useState } from "react";
import CharacterSelect from "./CharacterSelect.jsx";
import Game from "./Game.jsx";
import "./Style.css";

export default function App() {
  const [character, setCharacter] = useState(null);

  return (
    <div className="app">
      {!character ? (
        <CharacterSelect onSelect={setCharacter} />
      ) : (
        <Game character={character} onExit={() => setCharacter(null)} />
      )}
    </div>
  );
}
