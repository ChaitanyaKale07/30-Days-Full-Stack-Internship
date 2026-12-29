import Header from './components/Header'
import Footer from './components/Footer'
import { Routes, Route } from 'react-router-dom'


import Home from './pages/Home'
import Jobs from './pages/Jobs'
import Apply from './pages/Apply'
import Contact from './pages/Contact'
import JobDetails from './pages/JobDetails'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-grow flex flex-col">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

      <Footer />
    </div>
  )
}

export default App