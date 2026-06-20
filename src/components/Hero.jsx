import { useTheme } from '../context/ThemeContext'

export default function Hero() {
  const { isDark, colors } = useTheme()

  return (
    <section
      style={{ backgroundColor: colors.bg }}
      className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden transition-colors duration-300"
    >
      {/* Efek cahaya samar di background (blur) */}
      <div
        style={{
          background: `radial-gradient(circle, ${isDark ? 'rgba(128, 203, 196, 0.1)' : 'rgba(128, 203, 196, 0.2)'}, transparent)`
        }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 blur-[100px] rounded-full pointer-events-none"
      ></div>

      <div className="text-center max-w-3xl relative z-10">
        <p style={{ color: colors.accent }} className="font-medium tracking-wide mb-3 text-lg transition-colors">
          Halo, perkenalkan saya
        </p>
        <h1
          style={{ color: colors.text }}
          className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight transition-colors"
        >
          Satria Arief <br className="md:hidden" />
          <span style={{
            backgroundImage: `linear-gradient(to right, #80CBC4, #B4EBE6, #FFB433)`,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Wibowo
          </span>
        </h1>
        <h2
          style={{ color: colors.textSecondary }}
          className="text-xl md:text-2xl font-medium mb-8 transition-colors"
        >
          Desain UI/UX & Full Stack Developer Enthusiast
        </h2>
        <p
          style={{ color: colors.textTertiary }}
          className="text-lg leading-relaxed mb-10 max-w-2xl mx-auto transition-colors"
        >
          "Saya senang membangun aplikasi web dan mobile menggunakan teknologi modern serta terus belajar menjadi developer yang lebih baik setiap hari."
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="#projects"
            style={{
              backgroundColor: colors.accent2,
              color: isDark ? '#102A16' : '#ffffff',
              boxShadow: `0 0 20px ${isDark ? 'rgba(255, 180, 51, 0.3)' : 'rgba(255, 180, 51, 0.2)'}`,
            }}
            className="px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
            onMouseEnter={(e) => {
              e.target.style.boxShadow = `0 0 30px ${isDark ? 'rgba(255, 180, 51, 0.5)' : 'rgba(255, 180, 51, 0.3)'}`
            }}
            onMouseLeave={(e) => {
              e.target.style.boxShadow = `0 0 20px ${isDark ? 'rgba(255, 180, 51, 0.3)' : 'rgba(255, 180, 51, 0.2)'}`
            }}
          >
            Project me
          </a>
        </div>
      </div>
    </section>
  );
}