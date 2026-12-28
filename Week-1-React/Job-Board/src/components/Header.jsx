import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
      <h1 className="text-2xl font-bold text-blue-600">
        <Link to="/">JobFinder</Link>
      </h1>

      <nav className="flex gap-6">
        <Link to="/" className="text-gray-700 hover:text-blue-600">
          Home
        </Link>

        <Link to="/jobs" className="text-gray-700 hover:text-blue-600">
          Jobs
        </Link>

        <Link to="/apply" className="text-gray-700 hover:text-blue-600">
          Apply
        </Link>

        <Link to="/contact" className="text-gray-700 hover:text-blue-600">
          Contact
        </Link>
      </nav>
    </header>
  )
}

export default Header