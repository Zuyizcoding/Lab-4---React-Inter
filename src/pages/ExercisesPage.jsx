import ScenarioA from '../components/section1/ScenarioA.jsx'
import ScenarioB from '../components/section1/ScenarioB.jsx'
import ScenarioC from '../components/section1/ScenarioC.jsx'
import MouseTracker from '../components/section1/MouseTracker.jsx'
import UncontrolledLogin from '../components/section2/UncontrolledLogin.jsx'
import PostFetcher from '../components/section3/PostFetcher.jsx'
import ControlledSignup from '../components/section4/ControlledSignup.jsx'
import LocalStorageCounter from '../components/section7/LocalStorageCounter.jsx'

const ExercisesPage = () => {
  return (
    <div className="exercises-page">
      <header>
        <h2>Practical Exercises</h2>
        <p>
          Each section below maps directly to the tasks in <code>Lab 4.md</code>.
          Inspect the components and open DevTools to follow the lifecycle logs.
        </p>
      </header>

      <section>
        <h3>Section 1 – useEffect</h3>
        <div className="card-grid">
          <ScenarioA />
          <ScenarioB />
          <ScenarioC />
          <MouseTracker />
        </div>
      </section>

      <section>
        <h3>Section 2 – useRef</h3>
        <div className="card-grid">
          <UncontrolledLogin />
        </div>
      </section>

      <section>
        <h3>Section 3 – Data Fetching</h3>
        <div className="card-grid">
          <PostFetcher />
        </div>
      </section>

      <section>
        <h3>Section 4 – Controlled Forms</h3>
        <div className="card-grid">
          <ControlledSignup />
        </div>
      </section>

      <section>
        <h3>Section 7 – Custom Hooks</h3>
        <div className="card-grid">
          <LocalStorageCounter />
        </div>
      </section>
    </div>
  )
}

export default ExercisesPage


