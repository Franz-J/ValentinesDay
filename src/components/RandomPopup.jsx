import React, { useState, useEffect } from 'react'
import './RandomPopup.css'

const RandomPopup = ({ onClose }) => {
  const [popup, setPopup] = useState({
    type: 'message',
    title: '💌 A Special Message',
    content: "You are absolutely amazing!"
  })

  const messages = [
    "Every moment with you is a beautiful memory in the making.",
    "You make my heart skip a beat every single day.",
    "In a world full of choices, I'd choose you every single time.",
    "You're my favorite notification to receive.",
    "Love is not just a feeling, it's you.",
    "You are my today and all of my tomorrows.",
    "Being in love with you is the adventure of my life.",
    "Your smile lights up the entire room!",
    "You're a gift to those around you!",
    "You are awesome!",
  ]

  useEffect(() => {
    const randomMessage = messages[Math.floor(Math.random() * messages.length)]
    setPopup({
      type: 'message',
      title: '💌 A Special Message',
      content: randomMessage
    })
  }, [])

  return (
    <div className="popup-overlay show" onClick={onClose}>
      <div className="popup-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✕</button>
        
        <h2 style={{ color: '#667eea', marginBottom: '20px' }}>
          {popup?.title || '💌 A Message'}
        </h2>
        
        <div className="popup-body">
          <p className="popup-text message-text" style={{ color: '#764ba2', fontSize: '1.2em' }}>
            {popup?.content || "You are amazing!"}
          </p>
        </div>
        
        <button className="action-btn" onClick={onClose}>
          Close ✨
        </button>
      </div>
    </div>
  )
}

export default RandomPopup
