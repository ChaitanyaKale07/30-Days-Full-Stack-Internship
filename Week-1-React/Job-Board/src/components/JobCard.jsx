import { Link } from 'react-router-dom'

function JobCard({ job }) {
  return (
    <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md mt-8">

      <h2 className="text-2xl font-bold text-gray-800 mb-3">
        {job.title}
      </h2>

      <p className="text-gray-600 mb-2">
        Company: {job.company}
      </p>

      <p className="text-gray-600 mb-2">
        Location: {job.location}
      </p>

      <p className="text-gray-600 mb-4">
        Experience: {job.experience}
      </p>

      <Link
        to={`/jobs/${job.id}`}
        className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        View Details
      </Link>

    </div>
  )
}

export default JobCard