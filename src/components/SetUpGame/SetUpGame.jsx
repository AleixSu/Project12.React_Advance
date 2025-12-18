import React from 'react'
import BoardGame from '../BoardGame/BoardGame'
import Timer from '../Timer/Timer'

const SetUpGame = () => {
  console.log('⚙️ SetUpGame renderizado')
  return (
    <div>
      <Timer />
      <BoardGame />
    </div>
  )
}

export default SetUpGame
