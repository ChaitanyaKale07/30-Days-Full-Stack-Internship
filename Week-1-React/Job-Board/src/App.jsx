import Header from './components/Header'
import JobCard from './components/JobCard'
import Footer from './components/Footer'
import { useState } from 'react'

function App() {

  const [count, setCount] = useState(0)

  const [searchTerm, setSearchTerm] = useState("")

  const job = {
    title: "Frontend Developer",
    company: "Microsoft",
    location: "Pune",
    experience: "Fresher"
  }

  const job2 = {
    title: "Backend Developer",
    company: "Amazon", 
    location: "Mumbai",
    experience: "1-2 years"
  }

  const jobs = [job, job2]

  const filteredJobs = jobs.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.company.toLowerCase().includes(searchTerm.toLowerCase())
  ) 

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

    <input 
      type="text"
      placeholder="Search jobs..."
      value={ searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />

    <p className="text-gray-600 mt-2">
      You searched for: {searchTerm}
    </p>

    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
      Explore Jobs
    </button>

    <p className="text-lg font-bold mt-4">
      Count: {count}
    </p>

    <button onClick={() => setCount(count + 1)}>
      Increase Count
    </button>

    {filteredJobs.length > 0 ? (
      filteredJobs.map((item, index) => (
        <JobCard key={index} job={item} />
      ))
    ) : (
      <p className="text-gray-600 mt-6">
        No jobs found!
      </p>
    )}
    
  </main>

  <Footer />
</>

)
}

export default App