import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import jobs from '../data/jobs'

function Apply() {

  const [searchParams] = useSearchParams()

  const jobId = searchParams.get('job')

  const jobFromUrl = jobs.find(
    (item) => item.id === Number(jobId)
  )

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [selectedJob, setSelectedJob] = useState(
    jobFromUrl ? jobFromUrl.title : ""
  )
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    setSuccess("")

    if (name.trim() === "") {
      setError("Please enter your name.")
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

  return (
    <main className="min-h-screen bg-blue-50 flex justify-center items-center px-4 py-12">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4">
          Apply for a Job
        </h2>

        {error && (
          <p className="text-red-600 mb-4">{error}</p>
        )}

        {success && (
          <p className="text-green-600 mb-4">{success}</p>
        )}

        <label className="block mb-2">Full Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            setError("")
            setSuccess("")
          }}
          className="w-full border p-2 rounded-lg mb-4"
        />

        <label className="block mb-2">Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setError("")
            setSuccess("")
          }}
          className="w-full border p-2 rounded-lg mb-4"
        />

        <label className="block mb-2">Select Job</label>
        <select
          value={selectedJob}
          onChange={(e) => {
            setSelectedJob(e.target.value)
            setError("")
            setSuccess("")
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
  )
}

export default Apply