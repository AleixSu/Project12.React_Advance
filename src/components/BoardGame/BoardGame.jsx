import { memo } from 'react'
import { useGameContext } from '../../context/GameContext'
import './BoardGame.css'

const BoardGame = memo(() => {
  const { state, dispatch, finalTime } = useGameContext()

  const markCell = (index) => {
    if (!state.board[index] || state.gameOver) return
    dispatch({ type: 'MARK_CELL', payload: index })
  }

  const playAgain = () => {
    dispatch({ type: 'PLAY_AGAIN' })
  }

  return (
    <div className='board-game'>
      <div className='current-player'>
        Current Player: {state.currentPlayer ? 'X' : 'O'}
      </div>

      <div className='board'>
        {state.board.map((cell, index) => (
          <div
            key={index}
            className={`cell ${!cell ? 'marked' : ''} ${
              state.xCellsArray.includes(index) ? 'x-mark' : ''
            } ${state.oCellsArray.includes(index) ? 'o-mark' : ''}`}
            onClick={() => markCell(index)}
          >
            {!cell && (state.xCellsArray.includes(index) ? 'X' : 'O')}
            {console.log('🎮 BoardGame renderizado')}
          </div>
        ))}
      </div>

      {state.winner && (
        <div className='game-result win'>
          <h3>
            {state.winner} won in {finalTime}!
          </h3>
          <button onClick={playAgain} className='play-again-btn'>
            Play Again!
          </button>
        </div>
      )}

      {state.gameOver && !state.winner && (
        <div className='game-result draw'>
          <h3>Draw - Time: {finalTime}</h3>
          <button onClick={playAgain} className='play-again-btn'>
            Play Again!
          </button>
        </div>
      )}
    </div>
  )
})
export default BoardGame
