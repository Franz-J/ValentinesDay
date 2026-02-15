import React, { useState, useEffect } from 'react'
import './Fireworks.css'

const Fireworks = () => {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 2 + Math.random() * 1,
    }))
    setParticles(newParticles)
  }, [])

  return (
    <div className="fireworks">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="firework-particle"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
          }}
        >
          ✨
        </div>
      ))}
    </div>
  )
}

export default Fireworks
