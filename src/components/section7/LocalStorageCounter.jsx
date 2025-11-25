import { useLocalStorage } from '../../hooks/useLocalStorage'

const LocalStorageCounter = () => {
  const [count, setCount] = useLocalStorage('lab4-counter', 0)

  return (
    <div className="card">
      <h3>useLocalStorage – Persistent Counter</h3>
      <p>
        Refresh the page after incrementing; the value persists thanks to the
        custom hook.
      </p>
      <p className="count-display">{count}</p>
      <div className="button-row">
        <button onClick={() => setCount((value) => value + 1)}>Increment</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  )
}

export default LocalStorageCounter


