import { useCallback, useRef, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Stage } from './components/Stage'

export function App() {
  const [active, setActive] = useState(null)
  const selectRef = useRef(() => {})

  const handleSelect = useCallback((id) => {
    selectRef.current(id)
  }, [])

  const registerSelect = useCallback((fn) => {
    selectRef.current = fn
  }, [])

  return (
    <div className="app">
      <h1 className="sr-only">
        Siddhi Agrawal — IT engineering student, software developer and AI/ML
        enthusiast
      </h1>
      <Navbar active={active} onSelect={handleSelect} />
      <Stage
        onActive={setActive}
        onSelect={handleSelect}
        registerSelect={registerSelect}
      />
      <footer className="sr-only">
        © 2026 Siddhi Agrawal. Curious mind. Creative thinking. Constant
        building.
      </footer>
    </div>
  )
}

export default App
