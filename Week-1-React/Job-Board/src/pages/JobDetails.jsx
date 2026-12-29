import { useParams, Link } from 'react-router-dom'
import jobs from '../data/jobs'

function JobDetails() {
  const { id } = useParams()

  const selectedJob = jobs.find((item) => item.id === Number(id))

  if (!selectedJob) {
    return <h1 className="text-center text-2xl mt-10">Job Not Found!</h1>
  }

  return (
    <div className="flex-1 bg-blue-50 p-8">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md">

        <h1 className="text-3xl font-bold mb-4">
          {selectedJob.title}
        </h1>

        <p className="mb-2">Company: {selectedJob.company}</p>
        <p className="mb-2">Location: {selectedJob.location}</p>
        <p className="mb-2">Experience: {selectedJob.experience}</p>
        <p className="mb-2">Salary: {selectedJob.salary}</p>

        <h2 className="text-xl font-bold mt-6 mb-2">Job Description</h2>
        <p>{selectedJob.description}</p>

        <h2 className="text-xl font-bold mt-6 mb-2">Required Skills</h2>
        <ul className="list-disc pl-6">
          {selectedJob.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        <Link
            to={`/apply?job=${selectedJob.id}`}
            className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
            Apply Now
        </Link>

      </div>
    </div>
  )
}

export default JobDetails