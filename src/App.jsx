import React from 'react'
import { useTheme } from './context/ThemeContext' // Jalur sejajar dengan folder context
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Tools from './components/Tools'
import Projects from './components/Projects'
import Certificates from './components/Certificates'
import Contact from './components/Contact'

export default function App() {
  // Ambil data warna aktif dari ThemeContext
  const { colors } = useTheme();

  return (
    <div
      style={{
        backgroundColor: colors.bg,
        color: colors.text,
        transition: 'background-color 0.3s ease, color 0.3s ease'
      }}
      className="font-sans min-h-screen selection:bg-cyan-500/30"
    >
      <Navbar />

      {/* Jarak padding top agar konten tidak tertutup Navbar yang fixed */}
      <div className="pt-20">
        <Hero />
        <About />
        <Education />
        <Tools />
        <Projects />
        <Certificates />

        <Contact />
      </div>

      <footer style={{ borderTop: `1px solid ${colors.border}`, backgroundColor: colors.card }} className="text-center py-8 text-sm opacity-60">
        <p>&copy; {new Date().getFullYear()} Satria Arief Wibowo. Belajar, Berkarya, dan Membangun Solusi.</p>
      </footer>
    </div>
  )
}