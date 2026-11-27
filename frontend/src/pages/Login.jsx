
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShieldCheck, Mail, Lock, Eye, EyeOff, ArrowLeft
} from 'lucide-react'

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [role, setRole] = useState('patient')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setMessage('')

    setLoading(true)

    try {
      const response = await fetch('http://127.0.0.1:5000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Login failed')
      }

      if (data.user.role !== role) {
        throw new Error('Please select the correct account role.')
      }

      sessionStorage.setItem('cureai_user', JSON.stringify(data.user))

      setMessage('Login successful! Redirecting...')

      navigate('/dashboard')

    } catch (error) {
      setMessage(error.message || 'Cannot connect to server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F7EF] flex items-center justify-center p-6">
      <div className="w-full max-w-md">

        <Link to="/" className="inline-flex items-center gap-2 text-[#53665A] mb-8 hover:text-[#263D30]">
          <ArrowLeft size={18} /> Back to Home
        </Link>

        <div className="bg-white rounded-3xl p-8 shadow-xl border border-[#E7EBDD]">

          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="bg-[#E8F0E7] p-3 rounded-xl">
              <ShieldCheck size={28} className="text-[#54765D]" />
            </div>
            <h1 className="text-3xl font-bold text-[#263D30]">CureAI</h1>
          </div>

          <h2 className="text-2xl font-bold text-center text-[#263D30]">
            Welcome Back
          </h2>

          <p className="text-center text-gray-500 mt-2 mb-7">
            Sign in to continue to your account
          </p>

          <form onSubmit={handleLogin}>

            <label className="block text-sm font-semibold mb-2">Login As</label>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-200 mb-5 outline-none focus:ring-2 focus:ring-[#91AA91]"
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
              <option value="nurse">Nurse</option>
              <option value="administrator">Administrator</option>
            </select>

            <label className="block text-sm font-semibold mb-2">Email Address</label>

            <div className="flex items-center border border-gray-200 rounded-xl px-3 mb-5 focus-within:ring-2 focus-within:ring-[#91AA91]">
              <Mail size={18} className="text-gray-400" />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full p-3 outline-none bg-transparent"
              />
            </div>

            <label className="block text-sm font-semibold mb-2">Password</label>

            <div className="flex items-center border border-gray-200 rounded-xl px-3 mb-5 focus-within:ring-2 focus-within:ring-[#91AA91]">
              <Lock size={18} className="text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full p-3 outline-none bg-transparent"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {message && (
              <p className="text-sm text-center mb-4 text-[#54765D]">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#54765D] hover:bg-[#3E5F49] disabled:opacity-60 text-white py-3 rounded-xl font-semibold transition"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>

          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-[#54765D] font-semibold">
              Create Account
            </Link>
          </p>

        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          CureAI is an educational skin-screening research project.
        </p>

      </div>
    </div>
  )
}
