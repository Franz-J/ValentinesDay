import React from 'react'
import './Polaroid.css'

export default function Polaroid({ id, alt, onClick, src }) {
  return (
    <div className="polaroid" onClick={onClick}>
      <div className="polaroid-image">
        {src ? (
          <img src={src} alt={alt} className="polaroid-img" />
        ) : (
          <>
            <div className="placeholder-text">📸</div>
          </>
        )}
      </div>
      <div className="polaroid-caption">{alt}</div>
    </div>
  )
}
