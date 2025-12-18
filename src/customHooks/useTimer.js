import { useEffect, useRef, useState } from 'react'

const useTimer = (isTimeRunning) => {
  const [elapsedTime, setElapsedTime] = useState(0)
  const intervalIdRef = useRef(null)
  const startTimeRef = useRef(0)

  useEffect(() => {
    if (isTimeRunning) {
      startTimeRef.current = Date.now()
      intervalIdRef.current = setInterval(() => {
        setElapsedTime(Date.now() - startTimeRef.current)
      }, 10)
    } else {
      if (intervalIdRef.current) {
        clearInterval(intervalIdRef.current)
        intervalIdRef.current = null
      }
    }

    return () => {
      if (intervalIdRef.current) {
        clearInterval(intervalIdRef.current)
      }
    }
  }, [isTimeRunning])

  const formatTime = () => {
    let minutes = Math.floor(elapsedTime / (1000 * 60))
    let seconds = Math.floor((elapsedTime / 1000) % 60)
    let milliseconds = Math.floor((elapsedTime % 1000) / 10)

    minutes = String(minutes).padStart(2, '0')
    seconds = String(seconds).padStart(2, '0')
    milliseconds = String(milliseconds).padStart(2, '0')

    return `${minutes}:${seconds}:${milliseconds}`
  }

  return { formatTime, elapsedTime }
}

export default useTimer
