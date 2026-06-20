import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeTab, setActiveTab] = useState('demo') // 'demo' atau 'figma'
  const { isDark, colors } = useTheme()

  const projectList = [
    {
      title: "Platform PPDB Online SMK",
      description: "Sistem pendaftaran peserta didik baru terintegrasi dengan autentikasi aman, basis data real-time, dan dashboard admin.",
      tags: ["Next.js", "NextAuth", "MySQL", "Tailwind CSS"],
      image: "/projects/ppdb-thumbnail.png", // Ganti dengan path gambarmu
      demoUrl: "https://ppdb-demo-example.vercel.app", // Ganti dengan URL web demomu
      figmaUrl: "https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Ffile%2Fexample1%2FPPDB-UI-Design" 
    },
    {
      title: "Aplikasi Pengaduan Masyarakat",
      description: "Aplikasi layanan pelaporan keluhan warga berbasis web lokal dengan manajemen status laporan yang transparan.",
      tags: ["React", "Express.js", "MySQL", "Tailwind CSS"],
      image: "/projects/pengaduan-thumbnail.png",
      demoUrl: "https://project-sistem-pengaduan-masyarakat-nine.vercel.app/", // Bisa diisi link hosting/demo lokal
      figmaUrl: "https://embed.figma.com/design/UNA9iopBaae7geK9Rzd8AR/Untitled?node-id=0-1&embed-host=share"
    },
    {
      title: "E-Commerce & Kasir Web App",
      description: "Aplikasi toko online yang dilengkapi fitur keranjang belanja, integrasi payment gateway, dan manajemen stok produk.",
      tags: ["Next.js", "Supabase", "Tailwind CSS"],
      image: "/projects/ecommerce-thumbnail.png",
      demoUrl: "https://my-shop-demo.vercel.app",
      figmaUrl: "https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Ffile%2Fexample3%2FEcom-UI-Design"
    }
  ]

  const openModal = (project) => {
    setSelectedProject(project)
    setActiveTab('demo') // Reset tab ke demo setiap kali membuka project baru
  }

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
            Klik pada project untuk melihat demonstrasi web live dan hasil desain mockup Figma secara langsung.
          </p>
        </div>

        {/* Grid Project */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectList.map((project, idx) => (
            <div
              key={idx}
              onClick={() => openModal(project)}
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
                    Lihat Demo & Mockup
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
                  {project.tags.map((tag, tagIdx) => (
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

      {/* Interactive Showcase Modal */}
      {selectedProject && (
        <div
          style={{ backgroundColor: colors.overlay }}
          className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md p-4 sm:p-6 transition-colors"
        >
          <div
            style={{
              backgroundColor: colors.card,
              borderColor: colors.border
            }}
            className="border w-full max-w-5xl h-[85vh] rounded-2xl overflow-hidden flex flex-col relative shadow-2xl transition-colors"
          >
            {/* Top Bar Modal */}
            <div
              style={{
                backgroundColor: isDark ? 'rgba(30, 41, 59, 0.8)' : 'rgba(251, 248, 239, 0.95)',
                borderBottomColor: colors.border,
                color: colors.text
              }}
              className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 border-b backdrop-blur-sm sticky top-0 z-10 gap-4 transition-colors"
            >
              <div>
                <h3 className="text-lg font-bold leading-tight">{selectedProject.title}</h3>
                <p style={{ color: colors.textSecondary }} className="text-xs hidden sm:block mt-0.5">Preview Mode</p>
              </div>

              {/* Tab Switcher */}
              <div className="flex bg-black/5 dark:bg-white/5 p-1 rounded-xl border border-black/10 dark:border-white/10 self-start sm:self-center">
                <button
                  onClick={() => setActiveTab('demo')}
                  style={{
                    backgroundColor: activeTab === 'demo' ? (isDark ? '#1E293B' : '#FFFFFF') : 'transparent',
                    color: activeTab === 'demo' ? colors.text : colors.textSecondary
                  }}
                  className="text-xs font-bold px-4 py-2 rounded-lg transition-all flex items-center gap-2 shadow-sm"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                  Web Live Demo
                </button>
                <button
                  onClick={() => setActiveTab('figma')}
                  style={{
                    backgroundColor: activeTab === 'figma' ? (isDark ? '#1E293B' : '#FFFFFF') : 'transparent',
                    color: activeTab === 'figma' ? colors.text : colors.textSecondary
                  }}
                  className="text-xs font-bold px-4 py-2 rounded-lg transition-all flex items-center gap-2 shadow-sm"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 002-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Figma Mockup
                </button>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                style={{ color: colors.textSecondary }}
                className="hover:text-[#80CBC4] p-2 rounded-full transition absolute top-4 right-4 sm:static"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Viewport Konten Iframe */}
            <div className="flex-grow bg-slate-950 relative w-full h-full">
              {activeTab === 'demo' ? (
                <iframe
                  src={selectedProject.demoUrl}
                  title={`Live Demo ${selectedProject.title}`}
                  className="w-full h-full border-none bg-white"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  sandbox="allow-scripts allow-same-origin allow-forms"
                  loading="lazy"
                />
              ) : (
                <iframe
                  src={selectedProject.figmaUrl}
                  title={`Figma Mockup ${selectedProject.title}`}
                  className="w-full h-full border-none bg-[#1e1e1e]"
                  allowFullScreen
                  loading="lazy"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}