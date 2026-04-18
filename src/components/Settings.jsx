import { useState } from 'react'
import { useSettings, defaultSettings } from '../context/SettingsContext'
import '../styles/Settings.css'

export default function Settings({ onSave, onBack }) {
  const { settings } = useSettings()
  const [local, setLocal] = useState({ ...settings })

  function handleChange(key, value) {
    setLocal(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="settings-container">
      <h2 className="settings-title">Arcane Configuration</h2>

      <div className="settings-grid">
        <div className="setting-row">
          <label className="setting-label">Void (Map Background)</label>
          <input
            type="color"
            value={local.mapColor}
            onChange={e => handleChange('mapColor', e.target.value)}
            className="color-input"
          />
        </div>

        <div className="setting-row">
          <label className="setting-label">Grid Lines</label>
          <input
            type="color"
            value={local.gridColor}
            onChange={e => handleChange('gridColor', e.target.value)}
            className="color-input"
          />
        </div>

        <div className="setting-row">
          <label className="setting-label">Leviathan Body</label>
          <input
            type="color"
            value={local.leviathanColor}
            onChange={e => handleChange('leviathanColor', e.target.value)}
            className="color-input"
          />
        </div>

        <div className="setting-row">
          <label className="setting-label">Leviathan Head</label>
          <input
            type="color"
            value={local.headColor}
            onChange={e => handleChange('headColor', e.target.value)}
            className="color-input"
          />
        </div>

        <div className="setting-row">
          <label className="setting-label">Realm (Food)</label>
          <input
            type="color"
            value={local.realmColor}
            onChange={e => handleChange('realmColor', e.target.value)}
            className="color-input"
          />
        </div>
      </div>

      <div className="settings-actions">
        <button className="menu-btn" onClick={() => onSave(local)}>
          Seal the Pact
        </button>
        <button className="menu-btn" onClick={() => { setLocal({ ...defaultSettings }); onSave(defaultSettings) }}>
          Restore Defaults
        </button>
        <button className="menu-btn menu-btn-exit" onClick={onBack}>
          Abandon
        </button>
      </div>
    </div>
  )
}