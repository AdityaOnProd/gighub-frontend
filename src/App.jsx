import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Navbar from './components/navbar'
import Register from './pages/Register'
import Home from './pages/Home'
import JobDetails from './pages/JobDetails'

function App() {
  return (
    <BrowserRouter>
      {/* The Navbar sits outside the Routes, so it always stays on screen! */}
      <Navbar />
      
      {/* We wrap the routes in a main container so the page content doesn't touch the edges */}
      <main className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          {/* We will build these two pages next! */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App