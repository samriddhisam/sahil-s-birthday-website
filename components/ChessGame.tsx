'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, RefreshCw, Sparkles } from 'lucide-react'

type PieceType = 'K' | 'Q' | 'R' | 'B' | 'N' | 'P' | ''
type PieceColor = 'white' | 'black' | null

interface Piece {
  type: PieceType
  color: PieceColor
}

interface Move {
  fromRow: number
  fromCol: number
  toRow: number
  toCol: number
  score: number
}

interface ChessGameProps {
  onWin?: () => void
}

const pieceSymbols = {
  white: { K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙' },
  black: { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟' }
}

const pieceValues = {
  P: 10,
  N: 30,
  B: 30,
  R: 50,
  Q: 90,
  K: 900
}

const initialBoard: Piece[][] = [
  [{ type: 'R', color: 'black' }, { type: 'N', color: 'black' }, { type: 'B', color: 'black' }, { type: 'Q', color: 'black' }, { type: 'K', color: 'black' }, { type: 'B', color: 'black' }, { type: 'N', color: 'black' }, { type: 'R', color: 'black' }],
  [{ type: 'P', color: 'black' }, { type: 'P', color: 'black' }, { type: 'P', color: 'black' }, { type: 'P', color: 'black' }, { type: 'P', color: 'black' }, { type: 'P', color: 'black' }, { type: 'P', color: 'black' }, { type: 'P', color: 'black' }],
  [{ type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }],
  [{ type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }],
  [{ type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }],
  [{ type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }, { type: '', color: null }],
  [{ type: 'P', color: 'white' }, { type: 'P', color: 'white' }, { type: 'P', color: 'white' }, { type: 'P', color: 'white' }, { type: 'P', color: 'white' }, { type: 'P', color: 'white' }, { type: 'P', color: 'white' }, { type: 'P', color: 'white' }],
  [{ type: 'R', color: 'white' }, { type: 'N', color: 'white' }, { type: 'B', color: 'white' }, { type: 'Q', color: 'white' }, { type: 'K', color: 'white' }, { type: 'B', color: 'white' }, { type: 'N', color: 'white' }, { type: 'R', color: 'white' }],
]

export default function ChessGame({ onWin }: ChessGameProps) {
  const [board, setBoard] = useState<Piece[][]>(JSON.parse(JSON.stringify(initialBoard)))
  const [selectedSquare, setSelectedSquare] = useState<[number, number] | null>(null)
  const [currentTurn, setCurrentTurn] = useState<'white' | 'black'>('white')
  const [winner, setWinner] = useState<string | null>(null)
  const [moveCount, setMoveCount] = useState(0)
  const [capturedPieces, setCapturedPieces] = useState<{ white: PieceType[], black: PieceType[] }>({ white: [], black: [] })
  const [validMoves, setValidMoves] = useState<[number, number][]>([])
  const [isThinking, setIsThinking] = useState(false)
  const [moveHistory, setMoveHistory] = useState<string[]>([]) // Track all moves

  const resetGame = () => {
    try {
      setBoard(JSON.parse(JSON.stringify(initialBoard)))
      setSelectedSquare(null)
      setCurrentTurn('white')
      setWinner(null)
      setMoveCount(0)
      setCapturedPieces({ white: [], black: [] })
      setValidMoves([])
      setIsThinking(false)
      setMoveHistory([])
    } catch (error) {
      console.error('Error resetting game:', error)
    }
  }

  const isPathClear = (board: Piece[][], fromRow: number, fromCol: number, toRow: number, toCol: number): boolean => {
    const rowStep = toRow > fromRow ? 1 : toRow < fromRow ? -1 : 0
    const colStep = toCol > fromCol ? 1 : toCol < fromCol ? -1 : 0
    
    let currentRow = fromRow + rowStep
    let currentCol = fromCol + colStep

    while (currentRow !== toRow || currentCol !== toCol) {
      if (board[currentRow][currentCol].type !== '') return false
      currentRow += rowStep
      currentCol += colStep
    }
    return true
  }

  const isValidMove = (board: Piece[][], fromRow: number, fromCol: number, toRow: number, toCol: number): boolean => {
    if (fromRow === toRow && fromCol === toCol) return false
    if (toRow < 0 || toRow > 7 || toCol < 0 || toCol > 7) return false

    const piece = board[fromRow][fromCol]
    const targetPiece = board[toRow][toCol]

    if (!piece.type || !piece.color) return false
    if (targetPiece.color === piece.color) return false

    const rowDiff = Math.abs(toRow - fromRow)
    const colDiff = Math.abs(toCol - fromCol)

    switch (piece.type) {
      case 'P':
        if (piece.color === 'white') {
          if (fromCol === toCol && !targetPiece.type) {
            if (toRow === fromRow - 1) return true
            if (fromRow === 6 && toRow === 4 && !board[5][fromCol].type) return true
          }
          if (toRow === fromRow - 1 && colDiff === 1 && targetPiece.type) return true
        } else {
          if (fromCol === toCol && !targetPiece.type) {
            if (toRow === fromRow + 1) return true
            if (fromRow === 1 && toRow === 3 && !board[2][fromCol].type) return true
          }
          if (toRow === fromRow + 1 && colDiff === 1 && targetPiece.type) return true
        }
        return false

      case 'R':
        return (fromRow === toRow || fromCol === toCol) && isPathClear(board, fromRow, fromCol, toRow, toCol)

      case 'N':
        return (rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2)

      case 'B':
        return rowDiff === colDiff && rowDiff > 0 && isPathClear(board, fromRow, fromCol, toRow, toCol)

      case 'Q':
        return ((fromRow === toRow || fromCol === toCol) || (rowDiff === colDiff && rowDiff > 0)) && 
               isPathClear(board, fromRow, fromCol, toRow, toCol)

      case 'K':
        return rowDiff <= 1 && colDiff <= 1

      default:
        return false
    }
  }

  const getAllValidMoves = (board: Piece[][], color: PieceColor): Move[] => {
    const moves: Move[] = []
    for (let fromRow = 0; fromRow < 8; fromRow++) {
      for (let fromCol = 0; fromCol < 8; fromCol++) {
        const piece = board[fromRow][fromCol]
        if (piece.color === color) {
          for (let toRow = 0; toRow < 8; toRow++) {
            for (let toCol = 0; toCol < 8; toCol++) {
              if (isValidMove(board, fromRow, fromCol, toRow, toCol)) {
                moves.push({ fromRow, fromCol, toRow, toCol, score: 0 })
              }
            }
          }
        }
      }
    }
    return moves
  }

  const evaluateBoard = (board: Piece[][]): number => {
    let score = 0
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const piece = board[row][col]
        if (piece.type && piece.color) {
          const value = pieceValues[piece.type] || 0
          score += piece.color === 'black' ? value : -value
        }
      }
    }
    return score
  }

  const makeMove = (board: Piece[][], fromRow: number, fromCol: number, toRow: number, toCol: number): Piece[][] => {
    const newBoard = board.map(row => row.map(piece => ({ ...piece })))
    newBoard[toRow][toCol] = newBoard[fromRow][fromCol]
    newBoard[fromRow][fromCol] = { type: '', color: null }
    return newBoard
  }

  const findBestMove = (board: Piece[][], depth: number, isMaximizing: boolean, alpha: number, beta: number): { move: Move | null, score: number } => {
    try {
      if (depth === 0) {
        return { move: null, score: evaluateBoard(board) }
      }

      const moves = getAllValidMoves(board, isMaximizing ? 'black' : 'white')
      
      if (moves.length === 0) {
        return { move: null, score: isMaximizing ? -10000 : 10000 }
      }

      let bestMove: Move | null = null
      let bestScore = isMaximizing ? -Infinity : Infinity

      // Limit depth to prevent stack overflow, but allow more moves
      const maxDepth = Math.min(depth, 4)
      
      for (const move of moves) {
        try {
          const newBoard = makeMove(board, move.fromRow, move.fromCol, move.toRow, move.toCol)
          const { score } = findBestMove(newBoard, maxDepth - 1, !isMaximizing, alpha, beta)

          if (isMaximizing) {
            if (score > bestScore) {
              bestScore = score
              bestMove = move
            }
            alpha = Math.max(alpha, score)
          } else {
            if (score < bestScore) {
              bestScore = score
              bestMove = move
            }
            beta = Math.min(beta, score)
          }

          if (beta <= alpha) break
        } catch (moveError) {
          console.error('Error evaluating move:', moveError)
          // Continue with next move if this one fails
          continue
        }
      }

      // If no best move found (shouldn't happen), return first valid move
      if (!bestMove && moves.length > 0) {
        bestMove = moves[0]
      }

      return { move: bestMove, score: bestScore }
    } catch (error) {
      console.error('Error in findBestMove:', error)
      // Fallback: return first valid move
      const moves = getAllValidMoves(board, isMaximizing ? 'black' : 'white')
      return { move: moves.length > 0 ? moves[0] : null, score: 0 }
    }
  }

  const makeAIMove = (currentBoard: Piece[][]) => {
    try {
      // Prevent multiple simultaneous AI moves
      if (isThinking) {
        console.log('AI already thinking...')
        return
      }

      // Check if game is already won
      if (winner) {
        setIsThinking(false)
        return
      }

      // Check move count limit
      setMoveCount(currentMoveCount => {
        if (currentMoveCount >= 100) {
          console.log('Game reached 100 moves limit')
          setIsThinking(false)
          setCurrentTurn('white')
          return currentMoveCount
        }
        return currentMoveCount
      })

      setIsThinking(true)
      
      setTimeout(() => {
        try {
          // Re-check conditions inside timeout
          if (winner) {
            setIsThinking(false)
            return
          }

          // Use depth 3 for performance, but ensure it always returns a move
          const result = findBestMove(currentBoard, 3, true, -Infinity, Infinity)
          const move = result.move
          
          if (!move) {
            // If no move found, get any valid move as fallback
            const allMoves = getAllValidMoves(currentBoard, 'black')
            if (allMoves.length === 0) {
              console.log('No valid moves for AI')
              setIsThinking(false)
              setCurrentTurn('white')
              return
            }
            // Use first valid move if algorithm fails
            const fallbackMove = allMoves[0]
            
            const newBoard = currentBoard.map(row => row.map(piece => ({ ...piece })))
            const capturedPiece = newBoard[fallbackMove.toRow][fallbackMove.toCol]

            if (capturedPiece.type) {
              if (capturedPiece.type === 'K') {
                setWinner('black')
                onWin?.()
              }
              setCapturedPieces(prev => ({
                ...prev,
                black: [...prev.black, capturedPiece.type as PieceType]
              }))
            }

            const aiPiece = newBoard[fallbackMove.fromRow][fallbackMove.fromCol]
            newBoard[fallbackMove.toRow][fallbackMove.toCol] = newBoard[fallbackMove.fromRow][fallbackMove.fromCol]
            newBoard[fallbackMove.fromRow][fallbackMove.fromCol] = { type: '', color: null }

            setBoard(newBoard)
            setCurrentTurn('white')
            setMoveCount(prev => prev + 1)
            
            // Track AI move in history
            const aiMoveNotation = `AI-${aiPiece.type}${String.fromCharCode(97 + fallbackMove.fromCol)}${8 - fallbackMove.fromRow}-${String.fromCharCode(97 + fallbackMove.toCol)}${8 - fallbackMove.toRow}`
            setMoveHistory(prev => [...prev, aiMoveNotation])
          } else {
            const newBoard = currentBoard.map(row => row.map(piece => ({ ...piece })))
            const capturedPiece = newBoard[move.toRow][move.toCol]

            if (capturedPiece.type) {
              if (capturedPiece.type === 'K') {
                setWinner('black')
                onWin?.()
              }
              setCapturedPieces(prev => ({
                ...prev,
                black: [...prev.black, capturedPiece.type as PieceType]
              }))
            }

            const aiPiece = newBoard[move.fromRow][move.fromCol]
            newBoard[move.toRow][move.toCol] = newBoard[move.fromRow][move.fromCol]
            newBoard[move.fromRow][move.fromCol] = { type: '', color: null }

            setBoard(newBoard)
            setCurrentTurn('white')
            setMoveCount(prev => prev + 1)
            
            // Track AI move in history
            const aiMoveNotation = `AI-${aiPiece.type}${String.fromCharCode(97 + move.fromCol)}${8 - move.fromRow}-${String.fromCharCode(97 + move.toCol)}${8 - move.toRow}`
            setMoveHistory(prev => [...prev, aiMoveNotation])
          }
        } catch (error) {
          console.error('Error in AI move execution:', error)
          // Try to recover by getting any valid move
          try {
            const allMoves = getAllValidMoves(currentBoard, 'black')
            if (allMoves.length > 0) {
              const fallbackMove = allMoves[0]
              const newBoard = currentBoard.map(row => row.map(piece => ({ ...piece })))
              newBoard[fallbackMove.toRow][fallbackMove.toCol] = newBoard[fallbackMove.fromRow][fallbackMove.fromCol]
              newBoard[fallbackMove.fromRow][fallbackMove.fromCol] = { type: '', color: null }
              setBoard(newBoard)
              setCurrentTurn('white')
              setMoveCount(prev => prev + 1)
            }
          } catch (recoveryError) {
            console.error('Error recovering from AI move failure:', recoveryError)
          }
        } finally {
          setIsThinking(false)
        }
      }, 500)
    } catch (error) {
      console.error('Error making AI move:', error)
      setIsThinking(false)
    }
  }

  const handleSquareClick = (row: number, col: number) => {
    try {
      if (winner || isThinking || currentTurn !== 'white') return
      
      // Check move count limit - allow up to 100 moves
      if (moveCount >= 100) {
        console.log('Game reached 100 moves limit')
        return
      }

      if (selectedSquare) {
      const [selectedRow, selectedCol] = selectedSquare
      const piece = board[selectedRow][selectedCol]

      if (piece.color === 'white' && isValidMove(board, selectedRow, selectedCol, row, col)) {
        const newBoard = board.map(r => r.map(p => ({ ...p })))
        const capturedPiece = newBoard[row][col]

        if (capturedPiece.type) {
          if (capturedPiece.type === 'K') {
            setWinner('white')
            onWin?.()
          }
          setCapturedPieces(prev => ({
            ...prev,
            white: [...prev.white, capturedPiece.type as PieceType]
          }))
        }

        newBoard[row][col] = newBoard[selectedRow][selectedCol]
        newBoard[selectedRow][selectedCol] = { type: '', color: null }

        setBoard(newBoard)
        setSelectedSquare(null)
        setValidMoves([])
        setCurrentTurn('black')
        setMoveCount(prev => prev + 1)
        
        // Track move in history
        const moveNotation = `${piece.type}${String.fromCharCode(97 + selectedCol)}${8 - selectedRow}-${String.fromCharCode(97 + col)}${8 - row}`
        setMoveHistory(prev => [...prev, moveNotation])

        // Always trigger AI move if game is not won
        if (capturedPiece.type !== 'K') {
          // Use setTimeout to ensure state updates before AI move
          setTimeout(() => {
            makeAIMove(newBoard)
          }, 300)
        }
      } else {
        if (board[row][col].color === 'white') {
          setSelectedSquare([row, col])
          const moves: [number, number][] = []
          for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
              if (isValidMove(board, row, col, r, c)) {
                moves.push([r, c])
              }
            }
          }
          setValidMoves(moves)
        } else {
          setSelectedSquare(null)
          setValidMoves([])
        }
      }
    } else {
      if (board[row][col].color === 'white') {
        setSelectedSquare([row, col])
        const moves: [number, number][] = []
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            if (isValidMove(board, row, col, r, c)) {
              moves.push([r, c])
            }
          }
        }
        setValidMoves(moves)
      }
    }
    } catch (error) {
      console.error('Error handling square click:', error)
    }
  }

  const isValidMoveSquare = (row: number, col: number): boolean => {
    return validMoves.some(([r, c]) => r === row && c === col)
  }

  return (
    <section className="min-h-screen relative overflow-hidden py-20 px-4">
      {/* Chess Theme Background - Baby Pink */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-pink-100 to-pink-50">
        {/* Happy Birthday Stickers */}
        <motion.div
          animate={{ rotate: [0, 5, -5, 0], y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-10 left-10 text-6xl"
        >
          🎂
        </motion.div>
        <motion.div
          animate={{ rotate: [0, -5, 5, 0], y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
          className="absolute top-20 right-20 text-7xl"
        >
          🎉
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
          className="absolute bottom-20 left-20 text-8xl"
        >
          🎈
        </motion.div>
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-10 right-10 text-7xl"
        >
          🎁
        </motion.div>
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1.5 }}
          className="absolute top-1/2 left-20 text-6xl"
        >
          🎊
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 2 }}
          className="absolute top-1/3 right-10 text-7xl"
        >
          ✨
        </motion.div>
        {/* Decorative chess pieces */}
        <div className="absolute top-40 left-1/4 text-7xl text-teal-300 opacity-20">♔</div>
        <div className="absolute bottom-40 right-1/4 text-7xl text-purple-300 opacity-20">♛</div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-7xl mb-4"
          >
            ♔
          </motion.div>
          <h2 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-pink-600 via-rose-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Sahil's Chess Arena
          </h2>
          <p className="text-2xl text-gray-700 font-medium">
            Master the game of kings with advanced AI ♟️
          </p>
        </motion.div>

        {/* Game Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8 max-w-4xl mx-auto">
          <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-4 text-center shadow-lg">
            <div className="text-3xl mb-2">
              {currentTurn === 'white' ? '⚪' : '⚫'}
            </div>
            <p className="text-lg font-bold text-gray-800">
              {isThinking ? 'AI Thinking...' : currentTurn === 'white' ? 'Your Turn' : 'AI Turn'}
            </p>
          </div>
          <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-4 text-center shadow-lg">
            <div className="text-3xl mb-2">🎯</div>
            <p className="text-lg font-bold text-gray-800">{moveCount} Moves</p>
          </div>
          <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-4 text-center shadow-lg">
            <button
              onClick={resetGame}
              disabled={isThinking}
              className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-xl transition-all flex items-center justify-center space-x-2"
            >
              <RefreshCw className="w-5 h-5" />
              <span>New Game</span>
            </button>
          </div>
        </div>

        {/* Chess Board */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-pink-200 p-6 rounded-3xl shadow-2xl border-4 border-pink-300">
            <div className="grid grid-cols-8 gap-0 aspect-square">
              {board.map((row, rowIndex) =>
                row.map((piece, colIndex) => {
                  const isLight = (rowIndex + colIndex) % 2 === 0
                  const isSelected = selectedSquare?.[0] === rowIndex && selectedSquare?.[1] === colIndex
                  const isValidMove = isValidMoveSquare(rowIndex, colIndex)
                  
                  return (
                    <motion.button
                      key={`${rowIndex}-${colIndex}`}
                      whileHover={currentTurn === 'white' && !isThinking ? { scale: 1.05 } : {}}
                      whileTap={currentTurn === 'white' && !isThinking ? { scale: 0.95 } : {}}
                      onClick={() => handleSquareClick(rowIndex, colIndex)}
                      disabled={isThinking || currentTurn !== 'white'}
                      className={`aspect-square flex items-center justify-center text-6xl md:text-7xl transition-all relative font-bold ${
                        isLight ? 'bg-amber-50' : 'bg-amber-800'
                      } ${
                        isSelected ? 'ring-4 ring-cyan-400 ring-inset' : ''
                      } ${
                        isValidMove ? 'ring-4 ring-green-400 ring-inset' : ''
                      } ${
                        isThinking || currentTurn !== 'white' ? 'cursor-not-allowed' : 'hover:opacity-80 cursor-pointer'
                      }`}
                    >
                      {isValidMove && !piece.type && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-4 h-4 bg-green-500 rounded-full opacity-50" />
                        </div>
                      )}
                      {piece.type && piece.color && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="drop-shadow-lg relative z-10"
                        >
                          <span 
                            className={piece.color === 'white' 
                              ? 'text-white drop-shadow-2xl filter brightness-110' 
                              : 'text-gray-950 drop-shadow-2xl filter brightness-90'}
                            style={{ 
                              textShadow: piece.color === 'white' 
                                ? '2px 2px 4px rgba(0,0,0,0.8), 0 0 8px rgba(0,0,0,0.5)' 
                                : '2px 2px 4px rgba(255,255,255,0.8), 0 0 8px rgba(255,255,255,0.5)',
                              fontSize: '3rem'
                            }}
                          >
                            {pieceSymbols[piece.color][piece.type as keyof typeof pieceSymbols.white]}
                          </span>
                        </motion.span>
                      )}
                    </motion.button>
                  )
                })
              )}
            </div>
          </div>
        </div>

        {/* Captured Pieces */}
        <div className="grid grid-cols-2 gap-8 mt-8 max-w-4xl mx-auto">
          <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
              <span>⚪</span>
              <span>Your Captures</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {capturedPieces.white.map((piece, i) => (
                <span key={i} className="text-4xl">
                  {piece && pieceSymbols.black[piece as keyof typeof pieceSymbols.black] || ''}
                </span>
              ))}
              {capturedPieces.white.length === 0 && (
                <p className="text-gray-400 text-sm">No captures yet</p>
              )}
            </div>
          </div>
          <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
              <span>⚫</span>
              <span>AI Captures</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {capturedPieces.black.map((piece, i) => (
                <span key={i} className="text-4xl">
                  {piece && pieceSymbols.white[piece as keyof typeof pieceSymbols.white] || ''}
                </span>
              ))}
              {capturedPieces.black.length === 0 && (
                <p className="text-gray-400 text-sm">No captures yet</p>
              )}
            </div>
          </div>
        </div>

        {/* Winner Modal */}
        <AnimatePresence>
          {winner && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-md flex items-center justify-center z-50"
            >
              <motion.div
                initial={{ scale: 0.5, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                className="bg-gradient-to-br from-teal-400 to-emerald-500 p-12 rounded-3xl shadow-2xl text-center max-w-md"
              >
                <motion.div
                  animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-8xl mb-6"
                >
                  {winner === 'white' ? '👑' : '🤖'}
                </motion.div>
                <h2 className="text-5xl font-bold text-white mb-4">
                  {winner === 'white' ? 'Checkmate! You Win!' : 'Checkmate! AI Wins!'}
                </h2>
                <p className="text-2xl text-white mb-8">
                  {winner === 'white' ? 'Brilliant game, Sahil! ♔' : 'Great effort! Try again! ♚'}
                </p>
                <button
                  onClick={resetGame}
                  className="bg-white text-orange-600 font-bold text-xl py-4 px-8 rounded-full hover:bg-opacity-90 transition-all shadow-lg flex items-center space-x-3 mx-auto"
                >
                  <RefreshCw className="w-6 h-6" />
                  <span>Play Again</span>
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chess Tips */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 bg-white bg-opacity-90 backdrop-blur-sm rounded-3xl p-8 shadow-lg max-w-4xl mx-auto"
        >
          <h3 className="text-3xl font-bold text-gray-800 mb-4 flex items-center space-x-3">
            <Sparkles className="w-8 h-8 text-yellow-600" />
            <span>Chess Wisdom</span>
          </h3>
          <p className="text-xl text-gray-700 leading-relaxed italic mb-4">
            "Chess is the struggle against error." — Johannes Zukertort
          </p>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-amber-50 p-4 rounded-xl">
              <p className="font-bold text-gray-800 mb-2">✓ Valid Moves</p>
              <p className="text-gray-600 text-sm">Green ring shows where you can move</p>
            </div>
            <div className="bg-amber-50 p-4 rounded-xl">
              <p className="font-bold text-gray-800 mb-2">✓ AI Difficulty</p>
              <p className="text-gray-600 text-sm">Advanced minimax algorithm with alpha-beta pruning</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
