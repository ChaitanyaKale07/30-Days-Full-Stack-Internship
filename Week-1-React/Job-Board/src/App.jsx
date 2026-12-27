import Header from './components/Header'
import JobCard from './components/JobCard'
import Footer from './components/Footer'
import { useState, useEffect } from 'react'

function App() {

  const [count, setCount] = useState(0)

  const [searchTerm, setSearchTerm] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [selectedJob, setSelectedJob] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [apiError, setApiError] = useState("")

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

  const handleSubmit = (e) => {
    e.preventDefault()
    setSuccess("")

    if(name.trim() === ""){
      setError("Please enter your name")
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.")
      return
    }

    if (selectedJob === "") {
      setError("Please select a job.")
      return
    }

    setError("")
    setSuccess("Application submitted successfully!")

    console.log("Application submitted:", {
      name,
      email,
      selectedJob
    })

    setName("")
    setEmail("")
    setSelectedJob("")
  }

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch posts")
        }
        return response.json()
      })
      .then((data) => {
        setPosts(data)
        setLoading(false)
      })
      .catch((error) => {
        console.log(error)
        setApiError("Something went wrong while fetching posts.")
        setLoading(false)
      })
  }, [])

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

    <section className="mt-10 px-6">
      <h2 className="text-2xl font-bold mb-6">
        Latest Posts from API
      </h2>

      {loading ? (
        <p className="text-gray-600">Loading posts...</p>
      ) : apiError ? (
        <p className="text-red-600">{apiError}</p>
      ) : (
        posts.map((post) => (
          <div key={post.id} className="bg-white p-4 rounded-lg shadow-md mb-4">
            <h3 className="font-bold text-lg">
              {post.title}
            </h3>

            <p className="text-gray-600 mt-2">
              {post.body}
            </p>
          </div>
        ))
      )}
    </section>

    <form 
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-md mt-8 w-full max-w-md"
    >
      <h3 className="text-2xl font-bold md-4">
        Apply for a Job
      </h3>

      {error && (
        <p className="text-red-600 mb-4">
          {error}
        </p>
      )}

      {success && (
        <p className="text-green-600 mb-4">
          {success}
        </p>
      )}

      <label className="block md-2">
        Full Name
      </label>

      <input 
        type="text" 
        placeholder="Enter your name"
        value={name}
        onChange={(e) => {
          setName(e.target.value)
          setError("")
        }}
        className="w-full border p-2 rounded-lg mb-4"
      />

      <label className="block md-2">
        Email Address
      </label>

      <input 
        type="email" 
        placeholder="Enter your email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value)
          setError("")
        }}
        className="w-full border p-2 rounded-lg mb-4"
      />

      <label className="block md-2">
        Select Job
      </label>

      <select 
        value={selectedJob}
        onChange={(e) => {
          setSelectedJob(e.target.value)
          setError("")
        }}
        className="w-full border p-2 rounded-lg mb-4"
      >
        <option value="">Choose a job</option>
        <option value="Frontend Developer">Frontend Developer</option>
        <option value="Backend Developer">Backend Developer</option>
      </select>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
      >
        Submit Application
      </button>

    </form>
    
  </main>

  <Footer />
</>

)
}

export default App