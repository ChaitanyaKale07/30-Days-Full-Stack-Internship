function Contact() {
  return (
    <main className="min-h-screen bg-blue-50 flex flex-col items-center justify-center px-4">

      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Contact Us
      </h1>

      <div className="bg-white p-8 rounded-xl shadow-md text-center">
        <p className="text-gray-600 mb-4">
          Have questions? We'd love to hear from you.
        </p>

        <p className="font-semibold">
          Email: support@jobfinder.com
        </p>

        <p className="font-semibold mt-2">
          Location: Pune, India
        </p>
      </div>

    </main>
  )
}

export default Contact