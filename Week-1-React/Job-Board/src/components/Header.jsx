function Header() {
  return (
    <header className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
      <h1 className="text-2xl font-bold text-blue-600">
        JobFinder
      </h1>

      <nav className="flex gap-6">
        <a href="/" className="text-gray-700 hover:text-blue-600">
          Home
        </a>

        <a href="#jobs" className="text-gray-700 hover:text-blue-600">
          Jobs
        </a>

        <a href="#footer" className="text-gray-700 hover:text-blue-600">
          Contact
        </a>
      </nav>
    </header>
  )
}

export default Header