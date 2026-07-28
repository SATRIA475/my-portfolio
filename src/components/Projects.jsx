import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const { isDark, colors } = useTheme()

  const projectList = [
    {
      title: "Platform PPDB Online SMK",
      description: "Sistem Penerimaan Peserta Didik Baru (PPDB) berbasis web yang dirancang untuk mempermudah pendaftaran sekolah menengah kejuruan secara digital. Dilengkapi dengan sistem autentikasi pengguna yang aman, manajemen berkas pendaftar, kalkulasi nilai otomatis, serta dashboard administrator untuk validasi data peserta secara real-time.",
      tags: ["Next.js", "NextAuth", "MySQL", "Tailwind CSS"],
      features: [
        "Formulir pendaftaran interaktif dan validasi berkas otomatis",
        "Sistem autentikasi aman berbasis role (Siswa & Admin) via NextAuth",
        "Dashboard admin real-time untuk verifikasi & seleksi nilai",
        "Export data pendaftar ke format Excel/PDF"
      ],
      image: "/project/ppdb.png",
      demoUrl: "https://ppdb-demo-example.vercel.app",
      figmaUrl: ""
    },
    {
      title: "Aplikasi Pengaduan Masyarakat",
      description: "Platform layanan aspirasi dan pengaduan online rakyat untuk memfasilitasi komunikasi transparan antara warga dan pihak berwenang. Pengguna dapat melayangkan laporan keluhan beserta bukti foto, memantau riwayat tanggapan, serta melihat transparansi status penanganan laporan secara terbuka.",
      tags: ["React", "Express.js", "MySQL", "Tailwind CSS"],
      features: [
        "Pelaporan keluhan publik dilengkapi unggah foto bukti",
        "Pelacakan status laporan terintegrasi (Pending, Proses, Selesai)",
        "Panel kontrol petugas untuk menanggapi dan memvalidasi aduan",
        "Visualisasi data statistik keluhan publik secara transparan"
      ],
      image: "/project/app_pengaduan.png",
      demoUrl: "https://project-sistem-pengaduan-masyarakat-nine.vercel.app/",
      figmaUrl: "https://embed.figma.com/design/UNA9iopBaae7geK9Rzd8AR/Untitled?node-id=0-1&embed-host=share"
    },
    {
      title: "Web Portofolio Pribadi",
      description: "Website portofolio interaktif yang dibangun untuk menampilkan identitas profesional, katalog karya, serta keahlian teknis secara estetis. Mengusung arsitektur komponen React yang bersih, navigasi yang mulus, responsivitas tinggi di berbagai ukuran layar, serta alih tema gelap/terang secara dinamis.",
      tags: ["JavaScript", "React", "Tailwind CSS"],
      features: [
        "Desain responsif & adaptif untuk perangkat Mobile hingga Desktop",
        "Sistem switch tema Gelap (Dark) dan Terang (Light) via React Context",
        "Modal modal-detail interaktif dengan analisis statistik proyek",
        "Optimasi performa & animasi antarmuka yang halus"
      ],
      image: "/project/Web_porto.png",
      demoUrl: "https://my-portfolio-sigma-three-fd1ba6rx4i.vercel.app/",
      figmaUrl: "https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Ffile%2Fexample3%2FEcom-UI-Design"
    },
    {
      title: "Proyek Selanjutnya",
      description: "Proyek ini sedang dalam tahap perencanaan dan pengembangan aktif. Akan segera hadir dengan fitur-fitur menarik.",
      tags: [],
      features: [],
      image: null,
      demoUrl: "",
      figmaUrl: "",
      pending: true
    },
    {
      title: "Proyek Selanjutnya",
      description: "Proyek ini sedang dalam tahap perencanaan dan pengembangan aktif. Akan segera hadir dengan fitur-fitur menarik.",
      tags: [],
      features: [],
      image: null,
      demoUrl: "",
      figmaUrl: "",
      pending: true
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
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b pb-8" style={{ borderColor: `${colors.border}40` }}>
          <div>
            <h2
              style={{ color: colors.text }}
              className="text-3xl md:text-4xl font-bold flex items-center gap-4 transition-colors tracking-tight"
            >
              <span style={{ backgroundColor: colors.accent }} className="w-10 h-[3px] rounded-full transition-colors"></span>
              Featured Projects
            </h2>
            <p style={{ color: colors.textSecondary }} className="text-sm mt-3 max-w-xl leading-relaxed">
              Eksplorasi kumpulan proyek pilihan yang telah saya kembangkan. Klik pada kartu proyek untuk melihat demonstrasi visual, rincian fitur, serta statistik teknologi lengkap.
            </p>
          </div>
          <span style={{ color: colors.textTertiary, borderColor: colors.border }} className="text-xs px-3 py-1.5 rounded-full border border-dashed self-start md:self-auto whitespace-nowrap">
            {projectList.filter(p => !p.pending).length} Proyek Ditampilkan
          </span>
        </div>

        {/* Grid Project */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectList.map((project, idx) => {

            // Kartu Pending
            if (project.pending) {
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                    borderColor: colors.border
                  }}
                  className="border-2 border-dashed rounded-2xl overflow-hidden flex flex-col h-full relative"
                >
                  {/* Shimmer overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/[0.03] to-transparent pointer-events-none" />

                  {/* Thumbnail Placeholder */}
                  <div
                    style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)' }}
                    className="w-full h-52 flex flex-col items-center justify-center gap-3 relative overflow-hidden"
                  >
                    {/* Animated pulse rings */}
                    <div className="relative flex items-center justify-center">
                      <span className="absolute w-16 h-16 rounded-full border-2 border-dashed animate-spin" style={{ borderColor: `${colors.accent}40`, animationDuration: '6s' }} />
                      <span className="absolute w-10 h-10 rounded-full border border-dashed animate-spin" style={{ borderColor: `${colors.accent}30`, animationDuration: '4s', animationDirection: 'reverse' }} />
                      <div
                        style={{ backgroundColor: isDark ? 'rgba(128,203,196,0.1)' : 'rgba(128,203,196,0.15)', color: colors.accent }}
                        className="w-12 h-12 rounded-2xl flex items-center justify-center relative z-10"
                      >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      </div>
                    </div>
                    {/* Badge */}
                    <span
                      style={{ backgroundColor: isDark ? 'rgba(251,191,36,0.1)' : 'rgba(251,191,36,0.15)', color: '#F59E0B', borderColor: 'rgba(251,191,36,0.3)' }}
                      className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                      Dalam Proses
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 style={{ color: colors.textTertiary || colors.textSecondary }} className="text-base font-bold">
                        Proyek Selanjutnya
                      </h3>
                    </div>
                    <p style={{ color: colors.textSecondary }} className="text-sm leading-relaxed opacity-60 flex-grow">
                      Sedang dalam tahap perencanaan dan pengembangan. Nantikan segera!
                    </p>

                    {/* Skeleton tag placeholders */}
                    <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t" style={{ borderColor: `${colors.border}30` }}>
                      {[60, 72, 48].map((w, i) => (
                        <div
                          key={i}
                          style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)' }}
                          className={`h-5 rounded-md animate-pulse`}
                          style={{ width: `${w}px`, backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)' }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )
            }

            // Kartu Normal
            return (
            <div
              key={idx}
              onClick={() => setSelectedProject(project)}
              style={{
                backgroundColor: isDark ? colors.card : colors.cardHover,
                borderColor: colors.border
              }}
              className="border rounded-2xl overflow-hidden hover:border-[#80CBC4] shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer group flex flex-col h-full relative"
            >
              {/* Gambar/Thumbnail */}
              <div className="w-full h-52 overflow-hidden relative bg-slate-900/50">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 flex items-end p-5 transition-opacity duration-300">
                  <span className="bg-white/20 backdrop-blur-md text-white text-xs font-semibold px-4 py-2 rounded-xl border border-white/30 flex items-center gap-2 shadow-lg">
                    <span>Lihat Detail Proyek</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Detail Konten Card */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 style={{ color: colors.text }} className="text-lg font-bold mb-2.5 group-hover:text-[#80CBC4] transition-colors leading-snug">
                  {project.title}
                </h3>
                <p style={{ color: colors.textSecondary }} className="text-sm line-clamp-3 mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                {/* Tags Teknologi */}
                <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t" style={{ borderColor: `${colors.border}30` }}>
                  {project.tags.slice(0, 3).map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      style={{
                        backgroundColor: isDark ? 'rgba(128, 203, 196, 0.1)' : 'rgba(128, 203, 196, 0.15)',
                        color: isDark ? '#80CBC4' : '#00796B'
                      }}
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-md tracking-wide"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span style={{ color: colors.textTertiary }} className="text-[11px] px-1.5 py-1 font-medium">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>
            ) // end kartu normal
          })}
        </div>
      </div>

      {/* FULLPAGE TAKEOVER MODAL */}
      {selectedProject && (
        <div
          style={{ backgroundColor: colors.bg }}
          className="fixed inset-0 z-50 overflow-y-auto px-6 py-8 md:py-12 transition-colors duration-300 animate-fadeIn"
        >
          <div className="max-w-6xl mx-auto flex flex-col gap-8">

            {/* Tombol Kembali (Top Left Bar) */}
            <div className="flex items-center justify-between pb-4 border-b" style={{ borderColor: `${colors.border}40` }}>
              <button
                onClick={() => setSelectedProject(null)}
                style={{ color: colors.textSecondary }}
                className="flex items-center gap-2 text-sm font-semibold hover:text-[#80CBC4] transition-colors cursor-pointer group bg-black/5 dark:bg-white/5 px-4 py-2 rounded-xl"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Kembali ke Daftar Proyek
              </button>

              <span style={{ color: colors.textTertiary }} className="text-xs hidden sm:inline-block">
                Tekan ESC atau Klik Kembali
              </span>
            </div>

            {/* Core Layout Split Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">

              {/* SISI KIRI (Spans 7 Columns) */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div>
                  <h1 style={{ color: colors.text }} className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
                    {selectedProject.title}
                  </h1>
                </div>

                {/* Deskripsi Lengkap */}
                <div className="p-5 rounded-2xl border" style={{ backgroundColor: isDark ? colors.card : colors.cardHover, borderColor: colors.border }}>
                  <h3 style={{ color: colors.text }} className="text-xs font-bold uppercase tracking-wider mb-2 opacity-70">
                    Tentang Proyek
                  </h3>
                  <p style={{ color: colors.textSecondary }} className="text-sm md:text-base leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Statistik Ringkas Box Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Box 1: Jumlah Teknologi */}
                  <div style={{ backgroundColor: colors.card, borderColor: colors.border }} className="border p-4 rounded-2xl flex items-center gap-4 shadow-sm">
                    <div style={{ color: colors.accent, backgroundColor: `${colors.accent}15` }} className="p-3 rounded-xl">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                      </svg>
                    </div>
                    <div>
                      <div style={{ color: colors.text }} className="text-2xl font-extrabold leading-none">{selectedProject.tags.length}</div>
                      <div style={{ color: colors.textTertiary }} className="text-[11px] font-medium mt-1">Teknologi Digunakan</div>
                    </div>
                  </div>

                  {/* Box 2: Jumlah Fitur */}
                  <div style={{ backgroundColor: colors.card, borderColor: colors.border }} className="border p-4 rounded-2xl flex items-center gap-4 shadow-sm">
                    <div style={{ color: colors.accent2, backgroundColor: `${colors.accent2}15` }} className="p-3 rounded-xl">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    </div>
                    <div>
                      <div style={{ color: colors.text }} className="text-2xl font-extrabold leading-none">{selectedProject.features.length}</div>
                      <div style={{ color: colors.textTertiary }} className="text-[11px] font-medium mt-1">Fitur Utama</div>
                    </div>
                  </div>
                </div>

                {/* Tombol Aksi Tautan */}
                <div className="flex flex-wrap gap-3 pt-2">
                  {selectedProject.demoUrl ? (
                    <a href={selectedProject.demoUrl} target="_blank" rel="noreferrer" style={{ borderColor: colors.border, color: colors.text }} className="border px-5 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 hover:border-[#80CBC4] hover:text-[#80CBC4] transition-all hover:scale-[1.02] shadow-sm">
                      🌐 Buka Demo Live
                    </a>
                  ) : (
                    <div style={{ borderColor: colors.border, color: colors.textTertiary }} className="border px-5 py-3 rounded-xl text-xs font-medium flex items-center gap-2 opacity-50 bg-black/5 dark:bg-white/5 cursor-not-allowed">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                      </svg>
                      Tidak ada tautan Demo
                    </div>
                  )}

                  {selectedProject.figmaUrl ? (
                    <a href={selectedProject.figmaUrl} target="_blank" rel="noreferrer" style={{ borderColor: colors.border, color: colors.text }} className="border px-5 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 hover:border-[#80CBC4] hover:text-[#80CBC4] transition-all hover:scale-[1.02] shadow-sm">
                      🎨 Lihat Figma Mockup
                    </a>
                  ) : (
                    <div style={{ borderColor: colors.border, color: colors.textTertiary }} className="border px-5 py-3 rounded-xl text-xs font-medium flex items-center gap-2 opacity-50 bg-black/5 dark:bg-white/5 cursor-not-allowed">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                      </svg>
                      Tidak ada tautan Figma
                    </div>
                  )}
                </div>

                {/* Sub-Section: Chip Teknologi */}
                <div className="mt-2">
                  <div style={{ color: colors.text }} className="text-xs font-bold uppercase tracking-wider flex items-center gap-2 mb-3 opacity-80">
                    <span>{`</>`}</span> Tech Stack
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        style={{ backgroundColor: colors.card, borderColor: colors.border, color: colors.textSecondary }}
                        className="border px-3.5 py-2 rounded-xl text-xs font-semibold shadow-sm flex items-center gap-2 transition-colors"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#80CBC4]"></span>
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
                  className="w-full aspect-[16/10] border rounded-3xl overflow-hidden shadow-lg p-2 transition-colors"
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
                  <h3 style={{ color: colors.text }} className="text-sm font-bold flex items-center gap-2 mb-4 tracking-wide">
                    <span style={{ color: colors.accent2 }}>✨</span> FITUR UTAMA PROYEK
                  </h3>
                  <ul className="flex flex-col gap-3">
                    {selectedProject.features.map((feature, fIdx) => (
                      <li key={fIdx} style={{ color: colors.textSecondary }} className="text-xs md:text-sm flex items-start gap-3 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#80CBC4] mt-2 flex-shrink-0"></span>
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