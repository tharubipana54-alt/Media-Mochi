import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CollectionPage from './pages/CollectionPage'
import Navbar from './components/Navbar'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const App = () => {
  return (
    <div className="gradient-bg" style={{ minHeight: '100vh', position: 'relative' }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collection" element={<CollectionPage />} />
      </Routes>
      <ToastContainer
        toastStyle={{
          background: '#16161f',
          border: '1px solid rgba(108,99,255,0.3)',
          color: '#f0f0f8',
          fontFamily: "'Space Mono', monospace",
          fontSize: 13,
        }}
      />
    </div>
  )
}

export default App