import React, { useState } from 'react'
import './StorySegment.css'
import Polaroid from './Polaroid'
import MailLetter from './MailLetter'

export default function StorySegment({ segment, onLetterOpen }) {
  const [selectedImage, setSelectedImage] = useState(null)

  return (
    <div className="story-segment">
      <div className="segment-header">
        <h2>{segment.title}</h2>
        <p className="segment-subtitle">{segment.subtitle}</p>
        <p className="segment-story">{segment.storyText}</p>
      </div>

      <div className="content-wrapper">
        <div className="polaroid-gallery">
          {segment.images.map((image, idx) => (
            <div
              key={image.id}
              className="polaroid-wrapper"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <Polaroid
                id={image.id}
                alt={image.alt}
                src={image.src}
                onClick={() => setSelectedImage(image.id)}
              />
            </div>
          ))}
        </div>

        <div className="letter-section">
          <MailLetter
            letterContent={segment.letterContent}
            onOpen={onLetterOpen}
          />
        </div>
      </div>

      {selectedImage && (() => {
        const selectedImg = segment.images.find(img => img.id === selectedImage)
        return (
          <div
            className="image-modal"
            onClick={() => setSelectedImage(null)}
          >
            <div className="modal-content">
              <span className="close-btn">&times;</span>
              <div className="modal-polaroid">
                {selectedImg && selectedImg.src ? (
                  <img src={selectedImg.src} alt={selectedImg.alt} className="polaroid-image-large" />
                ) : (
                  <div className="polaroid-image-large">[Image]</div>
                )}
              </div>
            </div>
          </div>
        )
      })()}
    </div>
  )
}
