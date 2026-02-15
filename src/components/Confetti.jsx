import React, { useState, useEffect } from 'react'
import './Confetti.css'

const Confetti = () => {
  const [pieces, setPieces] = useState([])

  useEffect(() => {
    const newPieces = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 3 + Math.random() * 1,
      size: 10 + Math.random() * 20,
      rotation: Math.random() * 360,
      color: ['#ff1744', '#ff5252', '#ff6e40', '#ffb74d', '#ffd54f'][Math.floor(Math.random() * 5)],
    }))
    setPieces(newPieces)
  }, [])

  return (
    <div className="confetti-container">
      {pieces.map(piece => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={{
            left: `${piece.left}%`,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            width: `${piece.size}px`,
            height: `${piece.size}px`,
            backgroundColor: piece.color,
            transform: `rotate(${piece.rotation}deg)`,
          }}
        />
      ))}
    </div>
  )
}

export default Confetti
