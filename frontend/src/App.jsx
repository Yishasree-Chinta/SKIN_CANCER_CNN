
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Routes, Route, Link } from 'react-router-dom'
import {
  ShieldCheck, ScanFace, Activity, Upload,
  BrainCircuit, Stethoscope, ArrowRight,
  Menu, X, Microscope, HeartPulse
} from 'lucide-react'

import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Analyze from './pages/Analyze'
import './App.css'

function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#F7F7EF] text-[#263D30]">
      <nav className="bg-white border-b border-[#E7EBDD] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <ShieldCheck size={30} className="text-[#54765D]" />
            <span className="text-2xl font-bold">CureAI</span>
          </Link>
          <div className="hidden md:flex items-center gap-7">
            <a href="#about">About</a>
            <a href="#technology">Technology</a>
            <Link to="/login">Sign In</Link>
            <Link to="/register" className="bg-[#54765D] text-white px-5 py-3 rounded-xl">
              Get Started
            </Link>
          </div>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden p-6 flex flex-col gap-4 bg-white">
            <a href="#about">About</a>
            <a href="#technology">Technology</a>
            <Link to="/login">Sign In</Link>
            <Link to="/register">Register</Link>
          </div>
        )}
      </nav>

      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-[#54765D] font-bold mb-5">AI-POWERED SKIN SCREENING RESEARCH</p>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Smarter Skin Screening Through <span className="text-[#54765D]">Artificial Intelligence.</span>
          </h1>
          <p className="text-gray-600 text-lg leading-8 mt-6">
            Explore AI-assisted skin lesion classification using deep learning technology to support skin health awareness and medical evaluation.
          </p>
          <div className="flex gap-4 mt-8">
            <Link to="/register" className="bg-[#54765D] text-white px-7 py-4 rounded-xl font-semibold">
              Get Started <ArrowRight className="inline" size={18} />
            </Link>
            <a href="#about" className="border border-[#54765D] px-7 py-4 rounded-xl font-semibold">
              Learn More
            </a>
          </div>
          <div className="flex gap-10 mt-12">
            <div><h3 className="text-3xl font-bold">10K+</h3><p className="text-gray-500">Images</p></div>
            <div><h3 className="text-3xl font-bold">7</h3><p className="text-gray-500">Classes</p></div>
            <div><h3 className="text-3xl font-bold">AI</h3><p className="text-gray-500">Models</p></div>
          </div>
        </motion.div>
        <div className="bg-[#E8F0E7] p-12 rounded-[40px] text-center">
          <ScanFace size={130} strokeWidth={1} className="mx-auto text-[#54765D]" />
          <h2 className="text-2xl font-bold mt-6">Intelligent Skin Analysis</h2>
          <p className="text-gray-500 mt-3">Deep learning-based image classification</p>
          <div className="flex justify-center gap-6 mt-8">
            <BrainCircuit className="text-[#54765D]" size={30} />
            <Microscope className="text-[#54765D]" size={30} />
            <HeartPulse className="text-[#54765D]" size={30} />
          </div>
        </div>
      </section>

      <section id="about" className="bg-white py-20 text-center px-6">
        <h2 className="text-4xl font-bold">About CureAI</h2>
        <p className="max-w-3xl mx-auto text-gray-500 leading-8 mt-5">
          CureAI is an educational research project exploring AI-based skin lesion classification using the HAM10000 dataset.
        </p>
        <div className="grid md:grid-cols-3 gap-7 max-w-6xl mx-auto mt-12 text-left">
          {[
            { icon: Upload, title: 'Image Upload', text: 'Submit a skin lesion image for analysis.' },
            { icon: BrainCircuit, title: 'Deep Learning', text: 'Explore trained neural network models.' },
            { icon: Activity, title: 'Visual Explanation', text: 'View model attention using Grad-CAM.' }
          ].map((item) => (
            <div key={item.title} className="bg-[#F7F7EF] rounded-3xl p-8">
              <item.icon size={32} className="text-[#54765D]" />
              <h3 className="font-bold text-xl mt-5">{item.title}</h3>
              <p className="text-gray-500 mt-3">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="technology" className="py-20 text-center">
        <h2 className="text-4xl font-bold">Our AI Technology</h2>
        <p className="text-gray-500 mt-5">HAM10000 · TensorFlow · CNN · ResNet50 · Grad-CAM</p>
        <Link to="/register" className="inline-block mt-8 bg-[#54765D] text-white px-7 py-4 rounded-xl">
          Explore CureAI
        </Link>
      </section>

      <section className="bg-[#263D30] text-white text-center py-20 px-6">
        <Stethoscope size={40} className="mx-auto" />
        <h2 className="text-3xl font-bold mt-5">Explore AI-assisted skin screening</h2>
        <Link to="/register" className="inline-block bg-white text-[#263D30] px-7 py-4 rounded-xl mt-7">
          Create Account
        </Link>
      </section>

      <footer className="bg-white text-center py-7 text-gray-500 text-sm">
        © 2026 CureAI. Educational research prototype.
      </footer>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/analyze" element={<Analyze />} />
    </Routes>
  )
}

export default App
