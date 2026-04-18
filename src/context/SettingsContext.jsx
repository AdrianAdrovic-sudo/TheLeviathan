import { createContext, useContext } from 'react'

export const defaultSettings = {
  mapColor: '#0d0d1a',
  gridColor: '#1a1a2e',
  leviathanColor: '#6a0dad',
  realmColor: '#c8a94a',
  headColor: '#9b30d0'
}

export const SettingsContext = createContext({
  settings: defaultSettings,
  setSettings: () => {}
})

export function useSettings() {
  return useContext(SettingsContext)
}