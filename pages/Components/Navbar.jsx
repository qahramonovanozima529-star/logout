import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className="bg-slate-900 border-b border-slate-800 text-white px-6 py-4 flex justify-between items-center shadow-sm">
      <div className="text-xl font-bold tracking-wide bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
        MyAuthApp
      </div>
      <ul className="flex space-x-6 items-center font-medium text-sm">
        <li>
          <Link className="text-slate-300 hover:text-white transition-colors duration-200" href="/">
            Home
          </Link>
        </li>
        <li>
          <Link 
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition-all duration-200 shadow-md shadow-blue-600/20" 
            href="/login"
          >
            Login
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar