import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const { isDark, colors } = useTheme()

  const projectList = [
    {
      title: "Platform PPDB Online SMK",
      description: "Sistem pendaftaran peserta didik baru terintegrasi dengan autentikasi aman, basis data real-time, dan dashboard admin.",
      tags: ["Next.js", "NextAuth", "MySQL", "Tailwind CSS"],
      features: ["Situs web pendaftaran siswa", "Autentikasi NextAuth aman", "Dashboard admin real-time"],
      image: "/project/ppdb-thumbnail.png",
      demoUrl: "https://ppdb-demo-example.vercel.app",
      figmaUrl: "" // Sengaja dikosongkan untuk simulasi tombol "Tidak ada tautan" seperti di gambar
    },
    {
      title: "Aplikasi Pengaduan Masyarakat",
      description: "Aplikasi layanan pelaporan keluhan warga berbasis web lokal dengan manajemen status laporan yang transparan.",
      tags: ["React", "Express.js", "MySQL", "Tailwind CSS"],
      features: ["Manajemen status laporan", "Pelaporan keluhan warga", "Transparansi data publik"],
      image: "/project/app_pengaduan.png",
      demoUrl: "https://project-sistem-pengaduan-masyarakat-nine.vercel.app/",
      figmaUrl: "https://embed.figma.com/design/UNA9iopBaae7geK9Rzd8AR/Untitled?node-id=0-1&embed-host=share"
    },
    {
      title: "Web Portofolio Pribadi",
      description: "Web portofolio pribadi yang menampilkan profil, proyek, dan kredensial saya dengan desain modern dan responsif.",
      tags: ["JavaScript", "React", "Tailwind CSS"],
      features: ["Desain modern responsif", "Animasi interaktif", "Manajemen tema gelap/terang"],
      image: "/project/Web_porto.png",
      demoUrl: "https://my-portfolio-sigma-three-fd1ba6rx4i.vercel.app/",
      figmaUrl: "https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Ffile%2Fexample3%2FEcom-UI-Design"
    }
  ]

  return (
    <section
      id="projects"
      style={{ backgroundColor: colors.bg }}
      className="py-24 px-6 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <h2
            style={{ color: colors.text }}
            className="text-3xl font-bold flex items-center gap-4 transition-colors"
          >
            <span style={{ backgroundColor: colors.accent }} className="w-8 h-[2px] transition-colors"></span> Featured Projects
          </h2>
          <p style={{ color: colors.textSecondary }} className="text-sm mt-2 max-w-xl">
            Klik pada project untuk melihat demonstrasi detail tampilan, statistik teknologi, dan fitur utama secara lengkap.
          </p>
        </div>

        {/* Grid Project */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectList.map((project, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedProject(project)}
              style={{
                backgroundColor: isDark ? colors.card : colors.cardHover,
                borderColor: colors.border
              }}
              className="border rounded-2xl overflow-hidden hover:border-[#80CBC4]/50 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col h-full"
            >
              {/* Gambar/Thumbnail */}
              <div className="w-full h-48 overflow-hidden relative bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                  <span className="bg-white/10 backdrop-blur-md text-white text-xs font-semibold px-4 py-2 rounded-full border border-white/20">
                    Lihat Detail Proyek
                  </span>
                </div>
              </div>

              {/* Detail Konten */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 style={{ color: colors.text }} className="text-lg font-bold mb-2 group-hover:text-[#80CBC4] transition-colors">
                  {project.title}
                </h3>
                <p style={{ color: colors.textSecondary }} className="text-sm line-clamp-3 mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Tags Teknologi */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.slice(0, 3).map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      style={{
                        backgroundColor: isDark ? 'rgba(128, 203, 196, 0.1)' : 'rgba(128, 203, 196, 0.15)',
                        color: isDark ? '#80CBC4' : '#00796B'
                      }}
                      className="text-xs font-medium px-2.5 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FULLPAGE TAKEOVER MODAL - PERSIS SEPERTI DI IMAGE_935588.PNG */}
      {selectedProject && (
        <div
          style={{ backgroundColor: colors.bg }}
          className="fixed inset-0 z-50 overflow-y-auto px-6 py-10 md:py-16 transition-colors duration-300 animate-fadeIn"
        >
          <div className="max-w-6xl mx-auto flex flex-col gap-8">

            {/* Tombol Kembali (Top Left) */}
            <button
              onClick={() => setSelectedProject(null)}
              style={{ color: colors.textSecondary }}
              className="flex items-center gap-2 text-sm font-medium hover:text-[#80CBC4] self-start transition-colors cursor-pointer group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Kembali
            </button>

            {/* Core Layout Split Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">

              {/* SISI KIRI (Spans 7 Columns) */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div>
                  <h1 style={{ color: colors.text }} className="text-3xl md:text-5xl font-extrabold tracking-tight">
                    {selectedProject.title}
                  </h1>
                  <hr style={{ borderColor: colors.border }} className="mt-4 opacity-40" />
                </div>

                {/* Deskripsi */}
                <p style={{ color: colors.textSecondary }} className="text-sm md:text-base leading-relaxed opacity-95">
                  {selectedProject.description}
                </p>

                {/* Statistik Ringkas Box Grid */}
                <div className="grid grid-cols-2 gap-4 max-w-md">
                  {/* Box 1: Jumlah Teknologi */}
                  <div style={{ backgroundColor: colors.card, borderColor: colors.border }} className="border p-4 rounded-2xl flex items-center gap-3.5 shadow-sm">
                    <div style={{ color: colors.accent }} className="text-xl">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                      </svg>
                    </div>
                    <div>
                      <div style={{ color: colors.text }} className="text-lg font-extrabold leading-none">{selectedProject.tags.length}</div>
                      <div style={{ color: colors.textTertiary }} className="text-[11px] font-medium mt-1">Teknologi yang Digunakan</div>
                    </div>
                  </div>

                  {/* Box 2: Jumlah Fitur */}
                  <div style={{ backgroundColor: colors.card, borderColor: colors.border }} className="border p-4 rounded-2xl flex items-center gap-3.5 shadow-sm">
                    <div style={{ color: colors.accent2 }} className="text-xl">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    </div>
                    <div>
                      <div style={{ color: colors.text }} className="text-lg font-extrabold leading-none">{selectedProject.features.length}</div>
                      <div style={{ color: colors.textTertiary }} className="text-[11px] font-medium mt-1">Fitur Utama</div>
                    </div>
                  </div>
                </div>

                {/* Tombol Aksi Tautan (Link Hidup vs Tidak ada tautan) */}
                <div className="flex flex-wrap gap-3 mt-2">
                  {/* Demo Web Button */}
                  {selectedProject.demoUrl ? (
                    <a href={selectedProject.demoUrl} target="_blank" rel="noreferrer" style={{ borderColor: colors.border, color: colors.text }} className="border px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 hover:border-[#80CBC4]/60 transition-all hover:scale-[1.02]">
                      🌐 Buka Demo Live
                    </a>
                  ) : (
                    <div style={{ borderColor: colors.border, color: colors.textTertiary }} className="border px-5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2 opacity-40 bg-black/5 dark:bg-white/5 cursor-not-allowed">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                      </svg>
                      Tidak ada tautan
                    </div>
                  )}

                  {/* Figma/Code Repo Button */}
                  {selectedProject.figmaUrl ? (
                    <a href={selectedProject.figmaUrl} target="_blank" rel="noreferrer" style={{ borderColor: colors.border, color: colors.text }} className="border px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 hover:border-[#80CBC4]/60 transition-all hover:scale-[1.02]">
                      🎨 Lihat Figma Mockup
                    </a>
                  ) : (
                    <div style={{ borderColor: colors.border, color: colors.textTertiary }} className="border px-5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2 opacity-40 bg-black/5 dark:bg-white/5 cursor-not-allowed">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                      </svg>
                      Tidak ada tautan
                    </div>
                  )}
                </div>

                {/* Sub-Section: List Chip Teknologi */}
                <div className="mt-4">
                  <div style={{ color: colors.text }} className="text-sm font-bold flex items-center gap-2 mb-3">
                    <span>{`</>`}</span> Teknologi yang Digunakan
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        style={{ backgroundColor: colors.card, borderColor: colors.border, color: colors.textSecondary }}
                        className="border px-4 py-2 rounded-xl text-xs font-semibold shadow-sm flex items-center gap-2 transition-colors"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#80CBC4]"></span>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* SISI KANAN (Spans 5 Columns) */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {/* Frame Gambar Utama */}
                <div
                  style={{ backgroundColor: colors.card, borderColor: colors.border }}
                  className="w-full aspect-[16/10] border rounded-3xl overflow-hidden shadow-md p-2 transition-colors"
                >
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover rounded-2xl border border-black/5 dark:border-white/5 shadow-inner"
                  />
                </div>

                {/* Card Daftar Fitur Utama */}
                <div
                  style={{ backgroundColor: colors.card, borderColor: colors.border }}
                  className="border p-6 rounded-3xl shadow-sm transition-colors"
                >
                  <h3 style={{ color: colors.text }} className="text-sm font-bold flex items-center gap-2 mb-4">
                    <span style={{ color: colors.accent2 }}>✨</span> Fitur Utama
                  </h3>
                  <ul className="flex flex-col gap-3">
                    {selectedProject.features.map((feature, fIdx) => (
                      <li key={fIdx} style={{ color: colors.textSecondary }} className="text-xs md:text-sm flex items-start gap-3 leading-relaxed">
                        <span className="text-xs mt-1 opacity-50">▪</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}
    </section>
  )
}