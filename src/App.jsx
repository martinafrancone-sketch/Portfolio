import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Design from './pages/Design'
import Illustration from './pages/Illustration'
import About from './pages/About'
import NativeInstruments from './pages/cases/NativeInstruments'
import Sky from './pages/cases/Sky'
import BauerMedia from './pages/cases/BauerMedia'
import Armani from './pages/illustration/Armani'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-surface-bg-base">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/design" element={<Design />} />
            <Route path="/design/native-instruments" element={<ProtectedRoute><NativeInstruments /></ProtectedRoute>} />
            <Route path="/design/sky" element={<ProtectedRoute><Sky /></ProtectedRoute>} />
            <Route path="/design/bauer-media" element={<ProtectedRoute><BauerMedia /></ProtectedRoute>} />
            <Route path="/illustration" element={<Illustration />} />
            <Route path="/illustration/armani" element={<Armani />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
