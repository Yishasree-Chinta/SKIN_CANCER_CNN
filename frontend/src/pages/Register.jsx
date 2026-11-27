
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck, User, Mail, Lock, Eye, EyeOff, ArrowLeft
} from 'lucide-react'

export default function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [role, setRole] = useState('patient')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e) => {
    e.preventDefault()
    setMessage('')

    if (password !== confirmPassword) {
      setMessage('Passwords do not match.')
      return
    }

    if (password.length < 8) {
      setMessage('Password must contain at least 8 characters.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('http://127.0.0.1:5000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          full_name: fullName,
          email,
          password,
          role
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed.')
      }

      setMessage('Account created successfully! You can now sign in.')
      setFullName('')
      setEmail('')
      setPassword('')
      setConfirmPassword('')
      setRole('patient')
    } catch (error) {
      setMessage(error.message || 'Cannot connect to the server.')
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
            Create Account
          </h2>

          <p className="text-center text-gray-500 mt-2 mb-7">
            Join CureAI to get started
          </p>

          <form onSubmit={handleRegister}>

            <label className="block text-sm font-semibold mb-2">Full Name</label>
            <div className="flex items-center border border-gray-200 rounded-xl px-3 mb-5">
              <User size={18} className="text-gray-400" />
              <input
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                maxLength={100}
                className="w-full p-3 outline-none bg-transparent"
              />
            </div>

            <label className="block text-sm font-semibold mb-2">Email Address</label>
            <div className="flex items-center border border-gray-200 rounded-xl px-3 mb-5">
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

            <label className="block text-sm font-semibold mb-2">Register As</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-200 mb-5 outline-none focus:ring-2 focus:ring-[#91AA91]"
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
              <option value="nurse">Nurse</option>
            </select>

            <label className="block text-sm font-semibold mb-2">Password</label>
            <div className="flex items-center border border-gray-200 rounded-xl px-3 mb-5">
              <Lock size={18} className="text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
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

            <label className="block text-sm font-semibold mb-2">Confirm Password</label>
            <div className="flex items-center border border-gray-200 rounded-xl px-3 mb-6">
              <Lock size={18} className="text-gray-400" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={8}
                className="w-full p-3 outline-none bg-transparent"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="text-gray-400"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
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
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>

          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-[#54765D] font-semibold">
              Sign In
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
