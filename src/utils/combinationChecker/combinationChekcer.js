export const combinationChecker = (combinationsArray, playersArray) => {
  return combinationsArray.some((sequence) =>
    sequence.every((number) => playersArray.includes(number))
  )
}
