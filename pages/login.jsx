import React, { useState } from 'react'
import { useRouter } from 'next/router'

const Login = () => {
  const router = useRouter()
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    if (name === 'admin' && password === 'admin1234') {
      localStorage.setItem("isAuthenticated", 'true')
      router.push('/dashboard')
    } else {
      alert('Xatolik! Foydalanuvchi nomi yoki parol noto‘g‘ri.')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/80 w-full max-w-md border border-slate-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Xush kelibsiz</h2>
          <p className="text-sm text-slate-500 mt-2">Tizimga kirish uchun ma'lumotlarni kiriting</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Foydalanuvchi nomi</label>
            <input 
              type="text" 
              placeholder="admin" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Parol</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-xl transition-all duration-200 shadow-lg shadow-slate-900/10 mt-2"
          >
            Tizimga kirish
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login