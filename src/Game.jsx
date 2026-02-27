import { useEffect, useMemo, useRef, useState } from "react";
import Player from "./Components/Player.jsx";
import Obstacle from "./Components/Obstacle.jsx";
import Score from "./Components/Score.jsx";
import { ensureAudio, setMuted, sfxHit, sfxJump, sfxPoint } from "./utils/sfx.js";

const LS_BEST = "ant_go_best";
const LS_MUTED = "ant_go_muted";

function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}

function rectsOverlap(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

function pickObstacle(distance) {
  // As difficulty increases, add beetles more often.
  const beetleUnlocked = distance > 600;
  const r = Math.random();

  if (beetleUnlocked && r < 0.32) {
    // Beetles appear elevated so ant can pass underneath
    return { kind: "beetle", variant: "beetle", w: 56, h: 40, y: 38 };
  }

  // Stones (ground obstacles)
  const stoneR = Math.random();
  if (stoneR < 0.35) return { kind: "stone", variant: "small", w: 24, h: 28, y: 0 };
  if (stoneR < 0.70) return { kind: "stone", variant: "big", w: 32, h: 36, y: 0 };
  return { kind: "stone", variant: "group", w: 44, h: 32, y: 0 };
}

export default function Game({ character, onExit }) {
  const containerRef = useRef(null);
  const rafRef = useRef(0);
  const lastTRef = useRef(0);

  const [alive, setAlive] = useState(true);
  const [started, setStarted] = useState(false);

  const [playerY, setPlayerY] = useState(0);
  const playerYRef = useRef(0);
  const playerVyRef = useRef(0);
  const aliveRef = useRef(true);
  const startedRef = useRef(false);

  const [obstacles, setObstacles] = useState([]);
  const obstaclesRef = useRef([]);
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const [best, setBest] = useState(() => Number(localStorage.getItem(LS_BEST) || 0));
  const [muted, setMutedState] = useState(() => localStorage.getItem(LS_MUTED) === "1");

  const [bgX, setBgX] = useState(0);
  const [cloudX, setCloudX] = useState(0);

  const distanceRef = useRef(0);
  const nextSpawnRef = useRef(0.9);
  const lastPointSfxRef = useRef(0);
  const uidRef = useRef(1);

  const dims = useMemo(() => {
    // default sizes; we recompute in loop from container width
    // Ant is smaller than dinosaur
    return { playerX: 72, playerW: 40, playerH: 32, groundH: 54 };
  }, []);

  useEffect(() => {
    setMuted(muted);
  }, [muted]);

  useEffect(() => {
    aliveRef.current = alive;
  }, [alive]);

  useEffect(() => {
    startedRef.current = started;
  }, [started]);

  useEffect(() => {
    obstaclesRef.current = obstacles;
  }, [obstacles]);

  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  const jump = () => {
    ensureAudio();
    if (!startedRef.current) {
      startedRef.current = true;
      setStarted(true);
    }
    if (!aliveRef.current) return;
    // only if "on ground"
    if (playerYRef.current <= 0.5) {
      playerVyRef.current = 880;
      sfxJump();
    }
  };

  const restart = () => {
    ensureAudio();
    aliveRef.current = true;
    startedRef.current = false;
    setAlive(true);
    setStarted(false);
    playerYRef.current = 0;
    playerVyRef.current = 0;
    setPlayerY(0);
    obstaclesRef.current = [];
    setObstacles([]);
    scoreRef.current = 0;
    setScore(0);
    setBgX(0);
    setCloudX(0);
    distanceRef.current = 0;
    nextSpawnRef.current = 0.9;
    lastPointSfxRef.current = 0;
    lastTRef.current = 0;
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        jump();
      }
      if (e.code === "Enter" && !aliveRef.current) {
        e.preventDefault();
        restart();
      }
      if (e.code === "KeyM") {
        e.preventDefault();
        ensureAudio();
        setMutedState((m) => {
          const next = !m;
          localStorage.setItem(LS_MUTED, next ? "1" : "0");
          return next;
        });
      }
    };

    window.addEventListener("keydown", onKeyDown, { passive: false });
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onPointerDown = (e) => {
      // Tap/click anywhere to jump; if game over, tap to restart.
      e.preventDefault();
      if (!aliveRef.current) restart();
      else jump();
    };

    el.addEventListener("pointerdown", onPointerDown, { passive: false });
    return () => el.removeEventListener("pointerdown", onPointerDown);
  }, []);

  useEffect(() => {
    const tick = (t) => {
      rafRef.current = requestAnimationFrame(tick);
      if (!containerRef.current) return;

      if (!lastTRef.current) lastTRef.current = t;
      const dt = clamp((t - lastTRef.current) / 1000, 0, 1 / 20);
      lastTRef.current = t;

      if (!aliveRef.current) return;

      const width = containerRef.current.clientWidth || window.innerWidth;
      const playerX = dims.playerX;

      // difficulty / speed
      const dist = distanceRef.current;
      const speed = 360 + Math.min(520, dist * 0.06); // px/s

      // background parallax
      setBgX((x) => (x + speed * dt) % 100000);
      setCloudX((x) => (x + speed * 0.25 * dt) % 100000);

      // start running only after first input (still show idle state)
      if (!startedRef.current) return;

      // distance + score
      distanceRef.current += speed * dt;
      const nextScore = Math.floor(distanceRef.current / 18);
      if (nextScore !== scoreRef.current) {
        scoreRef.current = nextScore;
        setScore(nextScore);
      }

      // play "point" sfx each N points
      if (nextScore >= lastPointSfxRef.current + 100) {
        lastPointSfxRef.current = nextScore;
        sfxPoint();
      }

      // player physics
      const gravity = 2400; // px/s^2
      let vy = playerVyRef.current - gravity * dt;
      let y = playerYRef.current + vy * dt;
      if (y < 0) {
        y = 0;
        vy = 0;
      }
      playerVyRef.current = vy;
      if (y !== playerYRef.current) {
        playerYRef.current = y;
        setPlayerY(y);
      }

      // spawn
      nextSpawnRef.current -= dt;
      if (nextSpawnRef.current <= 0) {
        const spec = pickObstacle(distanceRef.current);
        const jitter = 40 + Math.random() * 140;
        const next = [
          ...obstaclesRef.current,
          { id: uidRef.current++, x: width + jitter, ...spec, passed: false },
        ];
        obstaclesRef.current = next;
        setObstacles(next);

        // spawn cadence scales with speed/distance
        const base = 0.95 - Math.min(0.35, distanceRef.current / 8000);
        nextSpawnRef.current = base + Math.random() * 0.55;
      }

      // obstacles movement + collision
      const playerRect = {
        x: playerX + 4,
        y: y + 4,
        w: dims.playerW - 8,
        h: dims.playerH - 6,
      };

      if (obstaclesRef.current.length) {
        let hit = false;
        const moved = [];
        for (const o of obstaclesRef.current) {
          const x2 = o.x - speed * dt;
          const oRect = { x: x2 + 4, y: o.y + 2, w: o.w - 8, h: o.h - 4 };
          if (!hit && rectsOverlap(playerRect, oRect)) hit = true;
          if (x2 + o.w > -60) moved.push({ ...o, x: x2 });
        }

        obstaclesRef.current = moved;
        setObstacles(moved);

        if (hit) {
          aliveRef.current = false;
          setAlive(false);
          sfxHit();
          setBest((prevBest) => {
            const b = Math.max(prevBest, nextScore);
            localStorage.setItem(LS_BEST, String(b));
            return b;
          });
        }
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [dims]);

  const animFrame = started && alive ? ((score / 6) | 0) % 2 : 0;
  const pose = !alive ? "dead" : playerY > 1 ? "jump" : started ? "run" : "idle";

  const onToggleMute = () => {
    ensureAudio();
    setMutedState((m) => {
      const next = !m;
      localStorage.setItem(LS_MUTED, next ? "1" : "0");
      return next;
    });
  };

  const onExitSafe = () => {
    ensureAudio();
    onExit?.();
  };

  return (
    <div className="stage-wrap">
      <div
        ref={containerRef}
        className={`game ${alive ? "" : "game-over"}`}
        style={{
          "--bgx": `${-bgX}px`,
          "--cloudx": `${-cloudX}px`,
        }}
      >
        <div className="game-title">Ant-Go</div>
        
        <Score
          score={score}
          best={best}
          muted={muted}
          onToggleMute={onToggleMute}
          onExit={onExitSafe}
        />

        <div className="ground" />

        <Player y={playerY} color={character.color} frame={animFrame} pose={pose} />

        {obstacles.map((o) => (
          <Obstacle key={o.id} obstacle={o} frame={animFrame} />
        ))}

        {!started && alive ? (
          <div className="overlay hint">
            <div className="panel">
              <div className="panel-title">Listo</div>
              <div className="panel-text">
                Pulsa <b>Espacio</b>/<b>↑</b> o haz <b>tap</b> para empezar
              </div>
            </div>
          </div>
        ) : null}

        {!alive ? (
          <div className="overlay">
            <div className="panel">
              <div className="panel-title">Game Over</div>
              <div className="panel-text">
                Puntos: <b>{score}</b> · Récord: <b>{best}</b>
              </div>
              <div className="panel-actions">
                <button className="primary" onClick={restart}>
                  Reiniciar
                </button>
                <button onClick={onExitSafe}>Menú</button>
              </div>
              <div className="panel-hint">Tip: tecla <b>M</b> para mutear</div>
            </div>
          </div>
        ) : null}

        <div className="touch-bar" aria-hidden="true">
          <button className="touch-btn" onClick={jump}>
            Saltar
          </button>
        </div>
      </div>
    </div>
  );
}


