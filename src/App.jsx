import { useState, useCallback } from 'react'
import confetti from 'canvas-confetti'
import FloatingHearts from './components/FloatingHearts'
import './App.css'

const noMessages = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Think again!",
  "Last chance!",
  "Surely not?",
  "You might regret this!",
  "Give it another thought!",
  "Are you positive?",
  "So sad...",
  "Please?",
  "Pretty please?",
  "With a cherry on top?",
  "I'll be really sad...",
  "Fine, I'll cry...",
]

function App() {
  const [noCount, setNoCount] = useState(0)
  const [yesPressed, setYesPressed] = useState(false)
  const [noButtonPosition, setNoButtonPosition] = useState({ top: null, left: null })

  const yesButtonScale = Math.min(1 + noCount * 0.15, 2.5)

  const handleYesClick = () => {
    setYesPressed(true)

    // Fire confetti from multiple angles
    const duration = 3000
    const end = Date.now() + duration

    const colors = ['#ff6b6b', '#ee5a5a', '#ff8787', '#ffc9c9', '#fff5f5', '#ff69b4']

    const frame = () => {
      confetti({
        particleCount: 6,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        colors: colors
      })
      confetti({
        particleCount: 6,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        colors: colors
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }

    // Initial burst
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: colors
    })

    frame()
  }

  const throwRoses = useCallback(() => {
    // Create rose emoji shape
    const scalar = 2
    const rose = confetti.shapeFromText({ text: '🌹', scalar })

    // Throw roses from random positions
    const randomX = Math.random()
    const randomAngle = Math.random() * 60 + 60 // Between 60 and 120 degrees

    confetti({
      particleCount: 8,
      angle: randomAngle,
      spread: 50,
      origin: { x: randomX, y: 0.9 },
      shapes: [rose],
      scalar,
      gravity: 0.8,
      drift: (Math.random() - 0.5) * 2,
      ticks: 200
    })

    // Also throw some from the sides
    confetti({
      particleCount: 5,
      angle: 45,
      spread: 40,
      origin: { x: 0, y: 0.7 },
      shapes: [rose],
      scalar,
      gravity: 0.8,
      ticks: 200
    })

    confetti({
      particleCount: 5,
      angle: 135,
      spread: 40,
      origin: { x: 1, y: 0.7 },
      shapes: [rose],
      scalar,
      gravity: 0.8,
      ticks: 200
    })
  }, [])

  const handleNoHover = useCallback(() => {
    setNoCount(prev => prev + 1)

    // Throw roses onto the screen
    throwRoses()

    // Calculate random position
    const maxX = window.innerWidth - 150
    const maxY = window.innerHeight - 60
    const randomX = Math.max(20, Math.floor(Math.random() * maxX))
    const randomY = Math.max(20, Math.floor(Math.random() * maxY))

    setNoButtonPosition({ top: randomY, left: randomX })
  }, [throwRoses])

  const getNoButtonText = () => {
    return noMessages[Math.min(noCount, noMessages.length - 1)]
  }

  if (yesPressed) {
    return (
      <div className="app celebration">
        <FloatingHearts count={30} />
        <div className="celebration-content">
          <h1 className="celebration-title">Yay!!!</h1>
          <div className="celebration-gif">
            <img
              src="https://media1.tenor.com/m/U7I0Im2L2Y0AAAAC/cat-smile-smiling-cat.gif"
              alt="Happy cat"
            />
          </div>
          <p className="celebration-message">I knew you'd say yes!</p>
          <p className="celebration-hearts">💕 💖 💕</p>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <FloatingHearts count={15} />
      <div className="valentine-card">
        <div className="card-content">
          <div className="cute-gif">
            <img
              src="https://media1.tenor.com/m/t7WGV6oRYJEAAAAC/kitten-hearts.gif"
              alt="Cute kitten with hearts"
            />
          </div>
          <h1 className="title">Will you be my Valentine?</h1>
          <div className="buttons">
            <button
              className="yes-button"
              style={{ transform: `scale(${yesButtonScale})` }}
              onClick={handleYesClick}
            >
              Yes!
            </button>
            <button
              className="no-button"
              onMouseEnter={handleNoHover}
              onClick={handleNoHover}
              style={noButtonPosition.top !== null ? {
                position: 'fixed',
                top: noButtonPosition.top,
                left: noButtonPosition.left,
              } : {}}
            >
              {getNoButtonText()}
            </button>
          </div>
          {noCount > 0 && (
            <p className="hint-text">
              {noCount < 5 ? "Oops! You seems to can't say no..." :
               noCount < 10 ? "Just say yes already!" :
               "You're really trying, aren't you? 😏"}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
