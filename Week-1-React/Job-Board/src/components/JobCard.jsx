function JobCard() {
  return (
    <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-3">
        Frontend Developer
      </h2>

      <p className="text-gray-600 mb-2">Company: Google</p>
      <p className="text-gray-600 mb-2">Location: Pune</p>
      <p className="text-gray-600 mb-4">Experience: Fresher</p>

      <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
        Apply Now
      </button>
    </div>
  )
}

export default JobCard