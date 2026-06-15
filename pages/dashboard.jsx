import React, { useEffect } from 'react'
import { useRouter } from 'next/router'

const Dashboard = () => {
  const router = useRouter()
  
  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated")
    if (!isAuthenticated) {
      router.push('/login')
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated")
    router.push('/login')
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Shaxsiy Kabinet</h1>
            <p className="text-sm text-slate-500 mt-1">Boshqaruv paneliga muvaffaqiyatli kirdingiz</p>
          </div>
          <button 
            onClick={handleLogout}
            className="bg-red-50 hover:bg-red-100 text-red-600 font-semibold px-5 py-2.5 rounded-xl transition-colors duration-200 text-sm flex items-center gap-2"
          >
            Tizimdan chiqish
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">Statistika</span>
            <h3 className="text-2xl font-bold text-slate-800 mt-4">1,248</h3>
            <p className="text-sm text-slate-400 mt-1">Ko'rishlar soni</p>
          </div>
          {/* Istasangiz shu yerga yana kartalar qo'shishingiz mumkin */}
        </div>
      </div>
    </div>
  )
}

export default Dashboard