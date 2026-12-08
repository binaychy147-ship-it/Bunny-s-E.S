import { Routes, Route } from 'react-router-dom'
import UseState from './Hooks/UseState.jsx'
import UseEffect from './Hooks/UseEffect.jsx'
import Contact from './Pages/Contact.jsx'
import Navbar from './Components/Navbar.jsx'
import Home from './Pages/Home.jsx'

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
    </div>
  )
}

export default App