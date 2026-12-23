import Header from './components/Header'
import JobCard from './components/JobCard'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />

      <main id="jobs">
        <h2>Find Your Dream Job</h2>
        <JobCard />
      </main>

      <Footer />
    </>
  )
}

export default App