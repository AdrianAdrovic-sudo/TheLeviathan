import { useState } from 'react'
import MainMenu from './components/MainMenu'
import Settings from './components/Settings'
import Game from './components/Game'
import { SettingsContext, defaultSettings } from './context/SettingsContext'

export default function App() {
  const [screen, setScreen] = useState('menu')
  const [mapSize, setMapSize] = useState(null)
  const [settings, setSettings] = useState(defaultSettings)

  function handleStartGame(size) {
    setMapSize(size)
    setScreen('game')
  }

  function handleSaveSettings(newSettings) {
    setSettings(newSettings)
    setScreen('menu')
  }

  return (
    <SettingsContext.Provider value={{ settings, setSettings }}>
      {screen === 'menu' && (
        <MainMenu
          onStart={handleStartGame}
          onSettings={() => setScreen('settings')}
        />
      )}
      {screen === 'settings' && (
        <Settings
          onSave={handleSaveSettings}
          onBack={() => setScreen('menu')}
        />
      )}
      {screen === 'game' && (
        <Game
          mapSize={mapSize}
          onBack={() => setScreen('menu')}
        />
      )}
    </SettingsContext.Provider>
  )
}