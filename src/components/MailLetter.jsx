import React, { useState } from 'react'
import './MailLetter.css'
import envelopeImg from '../assets/envelope.png'

export default function MailLetter({ letterContent, onOpen }) {
  const [isOpen, setIsOpen] = useState(false)

  const handleOpen = () => {
    setIsOpen(true)
    onOpen()
  }

  const handleClose = () => {
    setIsOpen(false)
  }

  return (
    <div className="mail-letter-container">
      {!isOpen ? (
        <div className="envelope" onClick={handleOpen}>
          {/* Use the provided envelope image from `src/assets/envelope.png` */}
          <img className="envelope-img" src={envelopeImg} alt="envelope" />
          <p className="click-hint">Click to open</p>
        </div>
      ) : (
        <div className="letter-open">
          <button className="close-letter-btn" onClick={handleClose}>
            ✕
          </button>
          <div className="letter-paper">
            <div className="letter-content">
              {letterContent && letterContent.includes('<') ? (
                <div dangerouslySetInnerHTML={{ __html: letterContent }} />
              ) : (
                letterContent
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
