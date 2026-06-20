import { useTheme } from '../context/ThemeContext';

export default function Hero() {
  const { isDark, colors } = useTheme();

  // Konfigurasi style bunderan badge adaptif tema
  const badgeStyle = {
    backgroundColor: isDark ? 'rgba(22, 28, 45, 0.85)' : '#ffffff',
    borderColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)',
    boxShadow: isDark
      ? '0 12px 28px -5px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255, 255, 255, 0.08)'
      : '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 2px 6px rgba(0, 0, 0, 0.02)'
  };

  const badgeClasses = "w-12 h-12 rounded-full border flex items-center justify-center backdrop-blur-md transform hover:scale-115 active:scale-95 transition-all duration-300 cursor-pointer";

  return (
    <section
      style={{ backgroundColor: colors.bg }}
      className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden transition-colors duration-500"
    >

      {/* SELECTION OF ADVANCED PLANETARY DOUBLE-ROTATION KEYFRAMES */}
      <style>{`
        /* Rotasi Searah Jarum Jam */
        @keyframes orbit-clockwise {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
        /* Kontra-Rotasi Searah Jarum Jam agar Ikon Tegak */
        @keyframes keep-upright-cw {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(-360deg); }
        }

        /* Rotasi Berlawanan Jarum Jam */
        @keyframes orbit-counter {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(-360deg); }
        }
        /* Kontra-Rotasi Berlawanan Jarum Jam agar Ikon Tegak */
        @keyframes keep-upright-ccw {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* Aturan Kecepatan Putaran Orbit */
        .animate-orbit-inner { animation: orbit-clockwise 30s linear infinite; }
        .animate-unrotate-inner { animation: keep-upright-cw 30s linear infinite; }

        .animate-orbit-middle { animation: orbit-counter 48s linear infinite; }
        .animate-unrotate-middle { animation: keep-upright-ccw 48s linear infinite; }

        .animate-orbit-outer { animation: orbit-clockwise 70s linear infinite; }
        .animate-unrotate-outer { animation: keep-upright-cw 70s linear infinite; }
      `}</style>

      {/* BACKGROUND LAYER: PLANETARY ORBIT SYSTEM */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">

        {/* === LAPISAN ORBIT 1: UTAMA & FRONTEND (React, Next.js, Tailwind, Figma) === */}
        <div
          style={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)' }}
          className="absolute left-1/2 top-1/2 w-[340px] h-[340px] md:w-[480px] md:h-[480px] border rounded-full animate-orbit-inner transition-colors duration-500"
        >
          {/* React (Jam 12) */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
            <div className="animate-unrotate-inner">
              <div style={badgeStyle} className={badgeClasses} title="React">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#00D8FF]">
                  <path d="M24 10.46c-.02-.3-.15-.58-.38-.76a5.5 5.5 0 00-4-.94c-1.34-3.15-3.3-5.65-5.54-7a3.54 3.54 0 00-3.31 0c-2.23 1.34-4.19 3.84-5.53 7a5.5 5.5 0 00-4 .94c-.22.18-.35.46-.37.76a4.23 4.23 0 00.18 1.83 5.42 5.42 0 004 .92c1.33 3.16 3.29 5.67 5.52 7a3.58 3.58 0 003.32 0c2.23-1.34 4.2-3.85 5.54-7a5.45 5.45 0 004-.92A4.18 4.18 0 0024 10.46zm-12 3.82a2.28 2.28 0 110-4.56 2.28 2.28 0 010 4.56z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Next.js (Jam 6) */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 pointer-events-auto">
            <div className="animate-unrotate-inner">
              <div style={badgeStyle} className={badgeClasses} title="Next.js">
                <svg viewBox="0 0 24 24" style={{ color: isDark ? '#ffffff' : '#000000' }} className="w-5 h-5 fill-current">
                  <path d="M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm5.158 17.518l-5.91-7.61V17.5h-1.424V7.555h1.362l5.772 7.453V7.555h1.424v9.963z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Tailwind CSS (Jam 9) */}
          <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
            <div className="animate-unrotate-inner">
              <div style={badgeStyle} className={badgeClasses} title="Tailwind CSS">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#38BDF8]">
                  <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Figma (Jam 3) */}
          <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 pointer-events-auto">
            <div className="animate-unrotate-inner">
              <div style={badgeStyle} className={badgeClasses} title="Figma">
                <svg viewBox="0 0 24 24" className="w-5 h-5">
                  <path fill="#F24E1E" d="M12 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
                  <path fill="#A259FF" d="M6 12a3 3 0 0 1 3-3h3v3a3 3 0 1 1-6 0z" />
                  <path fill="#1ABC9C" d="M12 12h3a3 3 0 1 1-3 3v-3z" />
                  <path fill="#0ACF83" d="M6 19a3 3 0 0 1 3-3h3v3a3 3 0 0 1-3 3 3 3 0 0 1-3-3z" />
                  <path fill="#FF7262" d="M12 9h3a3 3 0 1 0-3-3v3z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* === LAPISAN ORBIT 2: BACKEND, DATABASE, & INFRA (Express, Supabase, MySQL, GitHub) === */}
        <div
          style={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.035)' : 'rgba(0, 0, 0, 0.025)' }}
          className="absolute left-1/2 top-1/2 w-[580px] h-[580px] md:w-[780px] md:h-[780px] border rounded-full animate-orbit-middle transition-colors duration-500"
        >
          {/* Express.js (Jam 12) */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
            <div className="animate-unrotate-middle">
              <div style={badgeStyle} className={badgeClasses} title="Express.js">
                <span style={{ color: isDark ? '#ffffff' : '#000000' }} className="text-[11px] font-black font-mono tracking-tighter select-none">ex</span>
              </div>
            </div>
          </div>

          {/* GitHub (Jam 6) */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 pointer-events-auto">
            <div className="animate-unrotate-middle">
              <div style={badgeStyle} className={badgeClasses} title="GitHub">
                <svg viewBox="0 0 24 24" style={{ color: isDark ? '#ffffff' : '#000000' }} className="w-5 h-5 fill-current">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </div>
            </div>
          </div>

          {/* Supabase (Jam 9) */}
          <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
            <div className="animate-unrotate-middle">
              <div style={badgeStyle} className={badgeClasses} title="Supabase">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#3ECF8E]">
                  <path d="M21.362 9.354H14.03V2.261a.915.915 0 00-1.583-.615L3.109 12.981a.916.916 0 00.67 1.554h7.333v7.093a.915.915 0 001.583.615l9.338-11.335a.916.916 0 00-.67-1.554z" />
                </svg>
              </div>
            </div>
          </div>

          {/* MySQL (Jam 3) */}
          <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 pointer-events-auto">
            <div className="animate-unrotate-middle">
              <div style={badgeStyle} className={badgeClasses} title="MySQL">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#4479A1]">
                  <path d="M12 2C6.48 2 2 4.02 2 6.5s4.48 4.5 10 4.5 10-2.02 10-4.5S17.52 2 12 2zm0 11.5c-4.3 0-8.12-1.21-9.43-2.92-.04.3-.07.6-.07.92 0 2.48 4.48 4.5 10 4.5s10-2.02 10-4.5c0-.32-.03-.62-.07-.92-1.31 1.71-5.13 2.92-9.43 2.92zm0 4.5c-4.3 0-8.12-1.21-9.43-2.92-.04.3-.07.6-.07.92 0 2.48 4.48 4.5 10 4.5s10-2.02 10-4.5c0-.32-.03-.62-.07-.92-1.31 1.71-5.13 2.92-9.43 2.92z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* === LAPISAN ORBIT 3: DEVOPS & HARDWARE INTERACTION (Docker, Arduino) === */}
        <div
          style={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.015)' }}
          className="absolute left-1/2 top-1/2 w-[820px] h-[820px] md:w-[1080px] md:h-[1080px] border rounded-full animate-orbit-outer transition-colors duration-500"
        >
          {/* Docker (Jam 12 Jalur Luar) */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
            <div className="animate-unrotate-outer">
              <div style={badgeStyle} className={badgeClasses} title="Docker">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#2496ED]">
                  <path d="M13.983 11.078h2.119c.102 0 .186-.084.186-.186V8.774c0-.102-.084-.186-.186-.186h-2.119c-.102 0-.186.084-.186.186v2.118c0 .102.084.186.186.186zm-2.95.078h2.119c.102 0 .185-.084.185-.186V8.774c0-.102-.084-.186-.185-.186h-2.119c-.102 0-.186.084-.186.186v2.118c0 .102.084.186.186.186zm-2.934 0h2.119c.102 0 .185-.084.185-.186V8.774c0-.102-.084-.186-.185-.186H8.1c-.102 0-.186.084-.186.186v2.118c0 .102.084.186.186.186zm-2.95 0h2.119c.102 0 .185-.084.185-.186V8.774c0-.102-.084-.186-.185-.186H5.15c-.102 0-.186.084-.186.186v2.118c0 .102.084.186.186.186zm2.95-2.946h2.119c.102 0 .185-.084.185-.186V5.828c0-.102-.084-.186-.185-.186H8.1c-.102 0-.186.084-.186.186v2.118c0 .102.084.186.186.186zm2.934 0h2.119c.102 0 .185-.084.185-.186V5.828c0-.102-.084-.186-.185-.186h-2.119c-.102 0-.186.084-.186.186v2.118c0 .102.084.186.186.186zm2.95 0h2.119c.102 0 .186-.084.186-.186V5.828c0-.102-.084-.186-.186-.186h-2.119c-.102 0-.186.084-.186.186v2.118c0 .102.084.186.186.186zm-8.834 5.89h2.119c.102 0 .185-.084.185-.186v-2.118c0-.102-.084-.186-.185-.186H5.15c-.102 0-.186.084-.186.186v2.118c0 .102.084.186.186.186zm11.784-2.944h2.119c.102 0 .186-.084.186-.186V5.828c0-.102-.084-.186-.186-.186h-2.119c-.102 0-.186.084-.186.186v2.118c0 .102.084.186.186.186zm-2.95 5.89h2.119c.102 0 .186-.084.186-.186v-2.118c0-.102-.084-.186-.186-.186h-2.119c-.102 0-.186.084-.186.186v2.118c0 .102.084.186.186.186zm-5.884 0h2.119c.102 0 .185-.084.185-.186v-2.118c0-.102-.084-.186-.185-.186h-2.119c-.102 0-.186.084-.186.186v2.118c0 .102.084.186.186.186zm-2.934 0h2.119c.102 0 .185-.084.185-.186v-2.118c0-.102-.084-.186-.185-.186H8.1c-.102 0-.186.084-.186.186v2.118c0 .102.084.186.186.186zm16.162-3.14c-.146-.327-.504-.492-.892-.492h-1.3c-.027-.33-.12-.663-.284-.972l-.3-.56c.383-.69.314-1.2-.182-1.52-.455-.295-1.077-.14-1.638.35-.386-.174-.8-.292-1.237-.348V5.07c0-.442-.323-.787-.79-.787H11.23c-.468 0-.79.345-.79.787v1.173c-.437.056-.85.174-1.238.348-.56-.49-1.183-.645-1.638-.35-.496.32-.565.83-.182 1.52l-.3.56c-.164.31-.257.642-.284.972h-4.3c-.563 0-1.05.275-1.345.753a1.72 1.72 0 00-.11 1.634C2.17 14.36 5.61 17.5 9.984 17.5c6.237 0 11.455-4.333 12.383-9.524a1.733 1.733 0 00-.112-1.63z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Arduino (Jam 6 Jalur Luar) */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 pointer-events-auto">
            <div className="animate-unrotate-outer">
              <div style={badgeStyle} className={badgeClasses} title="Arduino">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-[#00979D]">
                  <path d="M7.5 7C4.46 7 2 9.24 2 12s2.46 5 5.5 5c2.14 0 4-1.12 5-2.76 1 1.64 2.86 2.76 5 2.76 3.04 0 5.5-2.24 5.5-5s-2.46-5-5.5-5c-2.14 0-4 1.12-5 2.76C11.5 8.12 9.64 7 7.5 7zm0 1.5c2.02 0 3.5 1.64 3.5 3.5s-1.48 3.5-3.5 3.5S4 13.86 4 12s1.48-3.5 3.5-3.5zm9 0c2.02 0 3.5 1.64 3.5 3.5s-1.48 3.5-3.5 3.5-3.5-1.64-3.5-3.5 1.48-3.5 3.5-3.5zM6 11.25v1.5h3v-1.5H6zm9 0v1.5h1.25V14h1.5v-1.25H19v-1.5h-1.25V10h-1.5v1.25H15z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* FOREGROUND CONTENT LAYER */}
      <div className="text-center max-w-3xl relative z-20">

        {/* Citebound Style Minimalist Badge */}
        <div className="inline-flex items-center gap-2 mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#EA4335] animate-pulse" />
          <span style={{ color: colors.textTertiary }} className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase font-mono opacity-80 transition-colors">
            UI/UX DESIGN & DEVELOPMENT PORTFOLIO
          </span>
        </div>

        <p style={{ color: colors.accent }} className="font-semibold tracking-wide mb-3 text-lg transition-colors">
          Halo, perkenalkan saya
        </p>

        <h1
          style={{ color: colors.text }}
          className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight transition-colors leading-tight"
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
          className="text-lg leading-relaxed mb-10 max-w-2xl mx-auto transition-colors opacity-90"
        >
          "Saya senang membangun aplikasi web dan mobile menggunakan teknologi modern serta terus belajar menjadi developer yang lebih baik setiap hari."
        </p>

        <div className="flex gap-4 justify-center">
          <a
            href="#projects"
            style={{
              backgroundColor: colors.accent2,
              color: isDark ? '#102A16' : '#ffffff',
              boxShadow: `0 10px 20px ${isDark ? 'rgba(255, 180, 51, 0.25)' : 'rgba(255, 180, 51, 0.15)'}`,
            }}
            className="px-8 py-3.5 rounded-full font-semibold transition-all duration-300 hover:scale-105 active:scale-95"
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = `0 15px 30px ${isDark ? 'rgba(255, 180, 51, 0.45)' : 'rgba(255, 180, 51, 0.25)'}`
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = `0 10px 20px ${isDark ? 'rgba(255, 180, 51, 0.25)' : 'rgba(255, 180, 51, 0.15)'}`
            }}
          >
            Project me
          </a>
        </div>
      </div>

    </section>
  );
}