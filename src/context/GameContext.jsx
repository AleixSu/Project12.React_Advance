import { createContext, useContext, useReducer, useState } from 'react'
import { gameReducer, INITIAL_STATE } from '../utils/reducer/gameReducer'

const GameContext = createContext(null)

export const GameProvider = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, INITIAL_STATE)
  const [finalTime, setFinalTime] = useState('00:00:00')

  return (
    <GameContext.Provider value={{ state, dispatch, finalTime, setFinalTime }}>
      {children}
    </GameContext.Provider>
  )
}

export const useGameContext = () => {
  const context = useContext(GameContext)
  if (!context) {
    throw new Error('useGameContext must be used within GameProvider')
  }
  return context
}
