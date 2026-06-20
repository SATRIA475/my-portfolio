import { useTheme } from '../context/ThemeContext'

export default function Education() {
  const { isDark, colors } = useTheme()

  return (
    <section
      id="education"
      style={{
        backgroundColor: isDark ? 'rgba(15, 23, 46, 0.5)' : 'rgba(128, 203, 196, 0.1)'
      }}
      className="py-24 px-6 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        <h2
          style={{ color: colors.text }}
          className="text-3xl font-bold mb-12 flex items-center gap-4 transition-colors"
        >
          <span style={{ backgroundColor: colors.accent }} className="w-8 h-[2px] transition-colors"></span> Education
        </h2>

        <div className="relative pl-8 ml-4 md:ml-0" style={{ borderLeftColor: colors.accent, borderLeftWidth: '2px' }}>
          {/* Titik di garis timeline */}
          <span
            style={{
              backgroundColor: colors.accent,
              borderColor: colors.bg,
              borderWidth: '4px'
            }}
            className="absolute -left-[17px] top-0 w-4 h-4 rounded-full transition-colors"
          ></span>

          <div
            style={{
              backgroundColor: isDark ? 'rgba(30, 41, 59, 0.8)' : 'rgba(251, 248, 239, 0.9)',
              borderColor: colors.border,
              color: colors.text
            }}
            className="border p-8 rounded-2xl hover:border-[#80CBC4]/50 transition-all duration-300 inline-block w-full max-w-3xl"
          >
            <h3 className="text-2xl font-bold mb-1">Sekolah Menengah Kejuruan (SMK)</h3>
            <p style={{ color: colors.accent }} className="font-medium mb-6 transition-colors">
              Jurusan: Rekayasa Perangkat Lunak (RPL)
            </p>

            <h4
              style={{ color: colors.textSecondary }}
              className="text-sm uppercase tracking-widest font-semibold mb-4 transition-colors"
            >
              Fokus Pembelajaran
            </h4>
            <div className="flex flex-wrap gap-3">
              {['Pemrograman Web', 'Pemrograman Mobile', 'Basis Data', 'Analisis Sistem', 'UI/UX Design', 'Software Development'].map((item, index) => (
                <span
                  key={index}
                  style={{
                    backgroundColor: isDark ? 'rgba(30, 41, 59, 0.6)' : 'rgba(180, 235, 230, 0.2)',
                    borderColor: colors.border,
                    color: colors.textSecondary
                  }}
                  className="border px-4 py-2 rounded-lg text-sm transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}