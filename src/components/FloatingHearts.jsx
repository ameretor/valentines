import { useMemo } from 'react'
import './FloatingHearts.css'

const FloatingHearts = ({ count = 15 }) => {
  const hearts = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 10}s`,
      animationDuration: `${10 + Math.random() * 15}s`,
      size: `${15 + Math.random() * 25}px`,
      opacity: 0.3 + Math.random() * 0.5,
    }))
  }, [count])

  return (
    <div className="floating-hearts-container">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="floating-heart"
          style={{
            left: heart.left,
            animationDelay: heart.animationDelay,
            animationDuration: heart.animationDuration,
            fontSize: heart.size,
            opacity: heart.opacity,
          }}
        >
          {['💕', '💖', '💗', '💓', '💝', '❤️'][Math.floor(Math.random() * 6)]}
        </div>
      ))}
    </div>
  )
}

export default FloatingHearts
