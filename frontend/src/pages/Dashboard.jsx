
import { useNavigate } from 'react-router-dom'
import {
  ShieldCheck, User, Upload, Activity, FileText,
  LogOut, Stethoscope, ArrowRight
} from 'lucide-react'

export default function Dashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(sessionStorage.getItem('cureai_user') || 'null')

  const handleLogout = () => {
    sessionStorage.removeItem('cureai_user')
    navigate('/login')
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F7EF]">
        <p>Please sign in to continue.</p>
        <button onClick={() => navigate('/login')} className="ml-3 text-[#54765D] font-bold">
          Sign In
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F7F7EF]">
      <header className="bg-white border-b border-[#E7EBDD] px-6 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck size={30} className="text-[#54765D]" />
            <div>
              <h1 className="text-2xl font-bold text-[#263D30]">CureAI</h1>
              <p className="text-xs text-gray-500">Skin Screening Platform</p>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 text-[#54765D] font-semibold">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <section className="bg-[#E8F0E7] rounded-3xl p-8 md:p-12">
          <p className="text-[#54765D] font-semibold mb-3">YOUR CUREAI DASHBOARD</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#263D30]">
            Welcome, {user.full_name}!
          </h2>
          <p className="text-gray-600 mt-3 max-w-xl">
            Use AI-assisted skin lesion screening to explore image classification results.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm text-[#54765D] font-semibold">
            <User size={16} />
            {user.role.charAt(0).toUpperCase() + user.role.slice(1)} Account
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-6 mt-10">
          <div className="bg-white p-7 rounded-3xl border border-[#E7EBDD]">
            <Upload size={28} className="text-[#54765D]" />
            <h3 className="text-xl font-bold text-[#263D30] mt-5">Skin Image Analysis</h3>
            <p className="text-gray-500 text-sm mt-2">Upload a skin lesion image for AI-assisted classification.</p>
            <button onClick={() => navigate('/analyze')} className="mt-6 flex items-center gap-2 text-[#54765D] font-semibold">
              Start Analysis <ArrowRight size={18} />
            </button>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-[#E7EBDD]">
            <Activity size={28} className="text-[#54765D]" />
            <h3 className="text-xl font-bold text-[#263D30] mt-5">AI Technology</h3>
            <p className="text-gray-500 text-sm mt-2">Deep learning models trained using the HAM10000 dataset.</p>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-[#E7EBDD]">
            <FileText size={28} className="text-[#54765D]" />
            <h3 className="text-xl font-bold text-[#263D30] mt-5">Screening Reports</h3>
            <p className="text-gray-500 text-sm mt-2">Review your AI screening results and explanations.</p>
          </div>
        </section>

        <section className="mt-10 bg-white border border-[#E7EBDD] rounded-3xl p-7">
          <div className="flex items-center gap-3">
            <Stethoscope className="text-[#54765D]" size={24} />
            <h3 className="text-lg font-bold text-[#263D30]">Important Medical Notice</h3>
          </div>
          <p className="text-gray-600 text-sm leading-7 mt-3">
            CureAI is an educational research prototype. Its AI predictions are not medical diagnoses. Always consult a qualified dermatologist for professional evaluation.
          </p>
        </section>
      </main>
    </div>
  )
}
