import { useState } from 'react'
import JobCard from '../components/JobCard'
import jobs from '../data/jobs'

function Jobs() {

  const [searchTerm, setSearchTerm] = useState("")

  const filteredJobs = jobs.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.company.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <main className="flex-1 bg-blue-50 py-12 px-4">

      <h1 className="text-3xl font-bold text-center mb-8">
        Available Jobs
      </h1>

      <input
        type="text"
        placeholder="Search jobs..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="block mx-auto border p-3 rounded-lg mb-8 w-full max-w-md"
      />

      <div className="flex flex-col items-center">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((item) => (
            <JobCard key={item.id} job={item} />
          ))
        ) : (
          <p className="text-gray-600">
            No jobs found!
          </p>
        )}
      </div>

    </main>
  )
}

export default Jobs