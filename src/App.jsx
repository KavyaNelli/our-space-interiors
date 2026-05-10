import { Routes, Route } from 'react-router-dom'
import InstaLanding from './pages/InstaLanding'
import Home from './pages/Home'

function App() {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/insta" element={<InstaLanding />} />
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<InstaLanding />} />
      </Routes>
    </div>
  )
}

export default App
