import React, { useState } from 'react'
import './Game.css'
import BoardGame from '../../components/BoardGame/BoardGame'
import SetUpGame from '../../components/SetUpGame/SetUpGame'
import { GameProvider } from '../../context/GameContext'

const Game = () => {
  const [startGame, setStartGame] = useState(true)

  return (
    <div className='game'>
      <h1>TIC TAC TOE</h1>
      <div className={startGame ? 'gameMenu' : 'noMenu'}>
        <button onClick={() => setStartGame(!startGame)}>
          {' '}
          {!startGame ? '<< GO BACK' : 'START GAME!'}
        </button>
        {!startGame && (
          <GameProvider>
            <SetUpGame />
          </GameProvider>
        )}
      </div>
    </div>
  )
}

export default Game
