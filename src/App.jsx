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
        // Diubah ke 0.5s biar transisi warna sinkron dan smooth dari atas sampai bawah
        transition: 'background-color 0.5s ease, color 0.5s ease'
      }}
      // KUNCI RESPONSIVE: w-full & overflow-x-hidden mastiin gak akan ada komponen dalam yang ngerusak lebar layar HP
      className="font-sans min-h-screen w-full overflow-x-hidden selection:bg-cyan-500/30 antialiased"
    >
      <Navbar />

      {/* Menggunakan tag semantic <main> dan dipastikan full-width */}
      <main className="pt-20 w-full">
        <Hero />
        <About />
        <Education />
        <Tools />
        <Projects />
        <Certificates />
        <Contact />
      </main>

      <footer
        style={{
          borderTop: `1px solid ${colors.border}`,
          backgroundColor: colors.card,
          transition: 'all 0.5s ease'
        }}
        className="text-center py-8 text-sm opacity-60 w-full"
      >
        <p>&copy; {new Date().getFullYear()} Satria Arief Wibowo. Belajar, Berkarya, dan Membangun Solusi.</p>
      </footer>
    </div>
  )
}