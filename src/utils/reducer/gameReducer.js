import { combinationChecker } from '../combinationChecker/combinationChekcer'

const INITIAL_STATE = {
  board: Array(9).fill(true),
  currentPlayer: true,
  xCellsArray: [],
  oCellsArray: [],
  gameOver: false,
  winner: null
}
const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]

const gameReducer = (state, action) => {
  switch (action.type) {
    case 'MARK_CELL': {
      const newBoard = [...state.board]
      newBoard[action.payload] = false

      let newXarray = [...state.xCellsArray]
      let newOarray = [...state.oCellsArray]

      if (state.currentPlayer) {
        newXarray.push(action.payload)
      } else {
        newOarray.push(action.payload)
      }
      let winner = null
      if (combinationChecker(WINNING_COMBINATIONS, newXarray)) {
        winner = 'X'
      } else if (combinationChecker(WINNING_COMBINATIONS, newOarray)) {
        winner = 'O'
      }

      const isDraw = !winner && !newBoard.includes(true)
      const isGameOver = winner !== null || isDraw

      return {
        ...state,
        board: newBoard,
        xCellsArray: newXarray,
        oCellsArray: newOarray,
        currentPlayer: !state.currentPlayer,
        gameOver: isGameOver,
        winner: winner
      }
    }

    case 'PLAY_AGAIN': {
      return {
        board: Array(9).fill(true),
        currentPlayer: true,
        xCellsArray: [],
        oCellsArray: [],
        gameOver: false,
        winner: null
      }
    }

    default:
      return state
  }
}

export { INITIAL_STATE, gameReducer }
