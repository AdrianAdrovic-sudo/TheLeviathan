import { useState } from 'react'
import { useSettings } from '../context/SettingsContext'
import '../styles/MainMenu.css'

export default function MainMenu({ onStart, onSettings }) {
  const [choosingSize, setChoosingSize] = useState(false)

  function handleQuit() {
    if (window.electronAPI) {
      window.electronAPI.quitApp()
    }
  }

  return (
    <div className="menu-container">
      <div className="menu-title-block">
        <h1 className="menu-title">THE LEVIATHAN</h1>
        <p className="menu-subtitle">That which consumes all things</p>
      </div>

      {!choosingSize ? (
        <div className="menu-buttons">
          <button className="menu-btn" onClick={() => setChoosingSize(true)}>
            Begin the Consumption
          </button>
          <button className="menu-btn" onClick={onSettings}>
            Settings
          </button>
          <button className="menu-btn menu-btn-exit" onClick={handleQuit}>
            Retreat into Darkness
          </button>
        </div>
      ) : (
        <div className="size-selection">
          <p className="size-label">Choose the Scale of Annihilation</p>
          <div className="size-buttons">
            <button className="size-btn" onClick={() => onStart('small')}>
              <span className="size-name">Small</span>
              <span className="size-desc">A minor realm. 20x20</span>
            </button>
            <button className="size-btn" onClick={() => onStart('medium')}>
              <span className="size-name">Medium</span>
              <span className="size-desc">A continent of dread. 30x30</span>
            </button>
            <button className="size-btn" onClick={() => onStart('large')}>
              <span className="size-name">Large</span>
              <span className="size-desc">The known world. 40x40</span>
            </button>
          </div>
          <button className="menu-btn back-btn" onClick={() => setChoosingSize(false)}>
            Return
          </button>
        </div>
      )}
    </div>
  )
}