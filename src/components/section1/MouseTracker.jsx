import { useEffect, useState } from 'react'

const MouseTracker = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (event) => {
      console.log('[MouseTracker]', event.clientX, event.clientY)
      setPosition({ x: event.clientX, y: event.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <div className="card">
      <h3>MouseTracker (cleanup demo)</h3>
      <p>
        Move your mouse anywhere in the viewport. Coordinates update via the
        <code>mousemove</code> listener.
      </p>
      <p className="coordinates">
        X: <span>{position.x}</span> | Y: <span>{position.y}</span>
      </p>
    </div>
  )
}

export default MouseTracker


