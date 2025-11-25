import { useEffect, useState } from 'react'

const ScenarioB = () => {
  const [tick, setTick] = useState(0)

  useEffect(() => {
    console.log(
      `[Scenario B] Effect ran after render. Current tick value: ${tick}`,
    )

    return () => {
      console.log('[Scenario B] Cleanup before the next render')
    }
  })

  return (
    <div className="card">
      <h3>Scenario B – Effect on every render</h3>
      <p>Dependency array: none. The effect runs after every render.</p>
      <button onClick={() => setTick((value) => value + 1)}>
        Re-render component (tick = {tick})
      </button>
      <p className="hint">
        Open the console to see the effect/cleanup firing on each render cycle.
      </p>
    </div>
  )
}

export default ScenarioB

