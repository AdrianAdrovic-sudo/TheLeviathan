import { useState, useEffect, useCallback, useRef } from 'react'
import { useSettings } from '../context/SettingsContext'
import '../styles/Game.css'

const SIZE_MAP = {
  small: 20,
  medium: 30,
  large: 40
}

const CELL_SIZE_MAP = {
  small: 24,
  medium: 18,
  large: 14
}

const INITIAL_SPEED = 150

function getInitialSnake(gridSize) {
  const mid = Math.floor(gridSize / 2)
  return [
    { x: mid, y: mid },
    { x: mid - 1, y: mid },
    { x: mid - 2, y: mid }
  ]
}

function randomRealm(gridSize, snake) {
  let pos
  do {
    pos = {
      x: Math.floor(Math.random() * gridSize),
      y: Math.floor(Math.random() * gridSize)
    }
  } while (snake.some(s => s.x === pos.x && s.y === pos.y))
  return pos
}

export default function Game({ mapSize, onBack }) {
  const { settings } = useSettings()
  const gridSize = SIZE_MAP[mapSize]
  const cellSize = CELL_SIZE_MAP[mapSize]

  const [snake, setSnake] = useState(() => getInitialSnake(gridSize))
  const [realm, setRealm] = useState(() => randomRealm(gridSize, getInitialSnake(gridSize)))
  const [direction, setDirection] = useState({ x: 1, y: 0 })
  const [gameState, setGameState] = useState('playing') // playing | dead | paused
  const [score, setScore] = useState(0)

  const dirRef = useRef({ x: 1, y: 0 })
  const snakeRef = useRef(snake)
  const realmRef = useRef(realm)
  const gameStateRef = useRef('playing')

  snakeRef.current = snake
  realmRef.current = realm
  gameStateRef.current = gameState

  const tick = useCallback(() => {
    if (gameStateRef.current !== 'playing') return

    const dir = dirRef.current
    const prev = snakeRef.current
    const head = prev[0]
    const newHead = { x: head.x + dir.x, y: head.y + dir.y }

    // Wall collision
    if (newHead.x < 0 || newHead.x >= gridSize || newHead.y < 0 || newHead.y >= gridSize) {
      setGameState('dead')
      gameStateRef.current = 'dead'
      return
    }

    // Self collision
    if (prev.some(s => s.x === newHead.x && s.y === newHead.y)) {
      setGameState('dead')
      gameStateRef.current = 'dead'
      return
    }

    const ateRealm = newHead.x === realmRef.current.x && newHead.y === realmRef.current.y

    let newSnake
    if (ateRealm) {
      newSnake = [newHead, ...prev]
      const newRealm = randomRealm(gridSize, newSnake)
      setRealm(newRealm)
      realmRef.current = newRealm
      setScore(s => s + 1)
    } else {
      newSnake = [newHead, ...prev.slice(0, -1)]
    }

    setSnake(newSnake)
    snakeRef.current = newSnake
  }, [gridSize])

  useEffect(() => {
    const interval = setInterval(tick, INITIAL_SPEED)
    return () => clearInterval(interval)
  }, [tick])

  useEffect(() => {
    function handleKey(e) {
      const cur = dirRef.current
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (cur.y !== 1) dirRef.current = { x: 0, y: -1 }
          break
        case 'ArrowDown':
        case 's':
        case 'S':
          if (cur.y !== -1) dirRef.current = { x: 0, y: 1 }
          break
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (cur.x !== 1) dirRef.current = { x: -1, y: 0 }
          break
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (cur.x !== -1) dirRef.current = { x: 1, y: 0 }
          break
        case 'Escape':
          setGameState(prev => {
            const next = prev === 'paused' ? 'playing' : prev === 'playing' ? 'paused' : prev
            gameStateRef.current = next
            return next
          })
          break
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  function handleRestart() {
    const init = getInitialSnake(gridSize)
    setSnake(init)
    snakeRef.current = init
    const newRealm = randomRealm(gridSize, init)
    setRealm(newRealm)
    realmRef.current = newRealm
    dirRef.current = { x: 1, y: 0 }
    setDirection({ x: 1, y: 0 })
    setScore(0)
    setGameState('playing')
    gameStateRef.current = 'playing'
  }

  const totalSize = gridSize * cellSize

  return (
    <div className="game-wrapper">
      <div className="game-header">
        <button className="hud-btn" onClick={onBack}>Return to Manor</button>
        <span className="score-display">Realms Consumed: {score}</span>
        <button className="hud-btn" onClick={() => {
          setGameState(prev => {
            const next = prev === 'paused' ? 'playing' : prev === 'playing' ? 'paused' : prev
            gameStateRef.current = next
            return next
          })
        }}>
          {gameState === 'paused' ? 'Resume' : 'Pause'}
        </button>
      </div>

      <div className="board-wrapper">
        <svg
          width={totalSize}
          height={totalSize}
          style={{ display: 'block' }}
        >
          {/* Background */}
          <rect width={totalSize} height={totalSize} fill={settings.mapColor} />

          {/* Grid lines */}
          {Array.from({ length: gridSize + 1 }).map((_, i) => (
            <g key={i}>
              <line
                x1={i * cellSize} y1={0}
                x2={i * cellSize} y2={totalSize}
                stroke={settings.gridColor} strokeWidth="0.5" opacity="0.4"
              />
              <line
                x1={0} y1={i * cellSize}
                x2={totalSize} y2={i * cellSize}
                stroke={settings.gridColor} strokeWidth="0.5" opacity="0.4"
              />
            </g>
          ))}

          {/* Realm */}
          <rect
            x={realm.x * cellSize + 1}
            y={realm.y * cellSize + 1}
            width={cellSize - 2}
            height={cellSize - 2}
            fill={settings.realmColor}
            rx={cellSize * 0.3}
            opacity="0.9"
          />
          {/* Realm glow */}
          <rect
            x={realm.x * cellSize + 3}
            y={realm.y * cellSize + 3}
            width={cellSize - 6}
            height={cellSize - 6}
            fill="none"
            stroke={settings.realmColor}
            strokeWidth="1"
            rx={cellSize * 0.2}
            opacity="0.5"
          />

          {/* Snake body */}
          {snake.slice(1).map((seg, i) => (
            <rect
              key={i}
              x={seg.x * cellSize + 1}
              y={seg.y * cellSize + 1}
              width={cellSize - 2}
              height={cellSize - 2}
              fill={settings.leviathanColor}
              rx={cellSize * 0.2}
              opacity={1 - (i / snake.length) * 0.4}
            />
          ))}

          {/* Snake head */}
          <rect
            x={snake[0].x * cellSize + 1}
            y={snake[0].y * cellSize + 1}
            width={cellSize - 2}
            height={cellSize - 2}
            fill={settings.headColor}
            rx={cellSize * 0.25}
          />
        </svg>

        {/* Overlays */}
        {gameState === 'dead' && (
          <div className="overlay">
            <h2 className="overlay-title">The Leviathan Perishes</h2>
            <p className="overlay-score">Realms consumed: {score}</p>
            <button className="menu-btn" onClick={handleRestart}>Rise Again</button>
            <button className="menu-btn menu-btn-exit" onClick={onBack}>Return to Manor</button>
          </div>
        )}

        {gameState === 'paused' && (
          <div className="overlay">
            <h2 className="overlay-title">The Void Awaits</h2>
            <button className="menu-btn" onClick={() => {
              setGameState('playing')
              gameStateRef.current = 'playing'
            }}>Continue the Hunger</button>
            <button className="menu-btn menu-btn-exit" onClick={onBack}>Return to Manor</button>
          </div>
        )}
      </div>

      <p className="controls-hint">WASD or Arrow Keys to move. ESC to pause.</p>
    </div>
  )
}