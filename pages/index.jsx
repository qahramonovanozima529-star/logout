import React from 'react'
import Navbar from './Components/Navbar'
import Link from 'next/link'

const Index = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col justify-center items-center text-center px-4 max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Bizning xavfsiz tizimimizga <br/>
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Xush Kelibsiz!
          </span>
        </h1>
        <p className="text-slate-500 mt-4 text-base md:text-lg max-w-md">
          Bu Next.js va Tailwind CSS yordamida yaratilgan chiroyli hamda xavfsiz login/dashboard shabloni.
        </p>
        <div className="mt-8">
          <Link 
            href="/login" 
            className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-8 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-blue-600/20"
          >
            Boshlash
          </Link>
        </div>
      </main>
    </div>
  )
}

export default Index