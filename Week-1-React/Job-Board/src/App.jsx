import Header from './components/Header'
import JobCard from './components/JobCard'
import Footer from './components/Footer'

function App() {
return (
<>
<Header />

  <main
    id="jobs"
    className="min-h-[300px] bg-blue-50 flex flex-col items-center justify-center text-center px-4 py-16 md:py-20"
  >
    <h2 className="text-4xl font-bold text-gray-800 mb-4">
      Find Your Dream Job
    </h2>

    <p className="text-gray-600 text-lg mb-6">
      Discover opportunities and build your career with JobFinder.
    </p>

    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
      Explore Jobs
    </button>

    <JobCard />
  </main>

  <Footer />
</>

)
}

export default App