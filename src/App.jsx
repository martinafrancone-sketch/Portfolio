import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Design from './pages/Design'
import Illustration from './pages/Illustration'
import About from './pages/About'
import NativeInstruments from './pages/cases/NativeInstruments'
import Sky from './pages/cases/Sky'
import BauerMedia from './pages/cases/BauerMedia'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-surface-bg-base">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/design" element={<Design />} />
            <Route path="/design/native-instruments" element={<NativeInstruments />} />
            <Route path="/design/sky" element={<Sky />} />
            <Route path="/design/bauer-media" element={<BauerMedia />} />
            <Route path="/illustration" element={<Illustration />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
