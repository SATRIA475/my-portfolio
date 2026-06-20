import { useTheme } from '../context/ThemeContext'

export default function About() {
  const { isDark, colors } = useTheme()

  return (
    <section
      id="about"
      style={{ backgroundColor: colors.bg }}
      className="py-24 pt-32 px-6 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        <h2
          style={{ color: colors.text }}
          className="text-3xl font-bold mb-12 flex items-center gap-4 transition-colors"
        >
          <span style={{ backgroundColor: colors.accent }} className="w-8 h-[2px] transition-colors"></span> About me
        </h2>

        <div className="flex flex-col md:flex-row gap-12 items-center">
          {/* Kolom Kiri: Foto Profil */}
          <div className="w-full md:w-1/3">
            <div className="relative group">
              {/* Efek kotak di belakang foto */}
              <div
                style={{
                  backgroundColor: colors.accent,
                  opacity: 0.2
                }}
                className="absolute inset-0 rounded-2xl translate-x-4 translate-y-4 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-300"
              ></div>

              {/* Tempat Foto */}
              <div
                style={{
                  borderColor: colors.border,
                  backgroundColor: isDark ? colors.card : colors.cardHover
                }}
                className="relative aspect-square rounded-2xl overflow-hidden border z-10 transition-colors"
              >
                <img
                  src="/fotome/foto_me.jpg"
                  alt="Satria Arief Wibowo"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Teks */}
          <div
            style={{ color: colors.textSecondary }}
            className="w-full md:w-2/3 space-y-6 transition-colors"
          >
            <p
              style={{ color: colors.text }}
              className="text-lg leading-relaxed transition-colors"
            >
              Saya adalah seorang pelajar Rekayasa Perangkat Lunak (RPL) yang memiliki minat besar di bidang pengembangan perangkat lunak, khususnya aplikasi web dan mobile. Saya aktif mempelajari berbagai teknologi modern seperti <strong style={{ color: colors.accent }} className="font-medium">React, React Native, Node.js, Express.js, dan MySQL</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              {[
                "Pelajar Rekayasa Perangkat Lunak (RPL)",
                "Tertarik pada dunia teknologi & pemrograman",
                "Berpengalaman mengembangkan proyek Fullstack",
                "Selalu semangat belajar teknologi baru",
                "Bercita-cita menjadi Software Engineer profesional"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span style={{ color: colors.accent }} className="mt-1">▹</span>
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}