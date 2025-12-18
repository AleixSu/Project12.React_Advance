import React, { memo, useEffect } from 'react'
import useTimer from '../../customHooks/useTimer'
import { useGameContext } from '../../context/GameContext'
import './Timer.css'

const Timer = memo(() => {
  const { state, setFinalTime } = useGameContext()
  const { formatTime } = useTimer(!state.gameOver)

  useEffect(() => {
    if (state.gameOver) {
      setFinalTime(formatTime())
    }
  }, [state.gameOver, formatTime, setFinalTime])

  return <div className='timer'>Time: {formatTime()}</div>
})

export default Timer
