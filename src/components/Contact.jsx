import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function Contact() {
    const { isDark, colors } = useTheme();
    const [copied, setCopied] = useState(false);
    const emailValue = 'satriaariefwibowo@gmail.com';

    const handleCopyEmail = (e) => {
        e.preventDefault();
        navigator.clipboard.writeText(emailValue);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const socialLinks = [
        {
            name: 'GitHub',
            value: 'github.com/SATRIA475',
            href: 'https://github.com/SATRIA475',
            icon: (
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 11.997c0-6.627-5.373-12-12-12" />
                </svg>
            ),
            color: isDark ? '#ffffff' : '#24292e',
            desc: 'Lihat repositori source code & proyek'
        },
        {
            name: 'LinkedIn',
            value: 'Satria Arief Wibowo',
            href: 'https://linkedin.com',
            icon: (
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
            ),
            color: '#0077B5',
            desc: 'Terhubung secara profesional'
        }
    ];

    return (
        <section
            id="contact"
            style={{ backgroundColor: colors.bg }}
            className="py-24 px-6 transition-colors duration-300 relative overflow-hidden"
        >
            {/* Background Ambient Glow Accent */}
            <div
                style={{ backgroundColor: colors.accent }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full blur-[140px] opacity-10 pointer-events-none"
            />

            <div className="max-w-6xl mx-auto relative z-10">

                {/* Header Section */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border mb-4" style={{ borderColor: `${colors.border}`, backgroundColor: `${colors.card}80` }}>
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span style={{ color: colors.accent }} className="text-xs font-bold tracking-widest uppercase">
                            Available For Work
                        </span>
                    </div>
                    <h2 style={{ color: colors.text }} className="text-3xl md:text-5xl font-extrabold tracking-tight transition-colors mb-4">
                        Mari Berkolaborasi!
                    </h2>
                    <p style={{ color: colors.textSecondary }} className="text-sm md:text-base leading-relaxed opacity-90">
                        Saya selalu terbuka untuk mendiskusikan proyek baru, ide kreatif, atau peluang karir sebagai software developer. Hubungi saya langsung via email atau media sosial.
                    </p>
                </div>

                {/* Grid 2 Kolom Kiri & Kanan */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

                    {/* SISI KIRI: KARTU UTAMA EMAIL (lg:col-span-7) */}
                    <div className="lg:col-span-7 flex">
                        <div
                            style={{ backgroundColor: colors.card, borderColor: colors.border }}
                            className="border p-8 rounded-3xl flex flex-col justify-between w-full shadow-lg relative overflow-hidden group transition-colors"
                        >
                            {/* Decorative Top Accent Bar */}
                            <div style={{ backgroundColor: colors.accent }} className="absolute top-0 left-0 right-0 h-1" />

                            <div>
                                <div className="flex items-center justify-between mb-8">
                                    {/* LOGO GMAIL VEKTOR PRESISI */}
                                    <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-center flex-shrink-0 p-3">
                                        <svg viewBox="0 0 24 24" className="w-full h-full">
                                            <path fill="#4285F4" d="M20 18h-2V9.25L12 13.5 6 9.25V18H4c-1.1 0-2-.9-2-2V7c0-1.1.9-2 2-2h1.5l6.5 4.75L18.5 5H20c1.1 0 2 .9 2 2v9c0 1.1-.9 2-2 2z" />
                                            <path fill="#34A853" d="M4 18h2V9.25L4 7.75V18z" />
                                            <path fill="#EA4335" d="M20 7v2.25L12 13.5 4 9.25V7l8 5.75L20 7z" />
                                            <path fill="#FBBC04" d="M18 18h2V7.75l-2 1.5V18z" />
                                        </svg>
                                    </div>
                                    <span style={{ color: colors.textTertiary || colors.textSecondary }} className="text-xs font-mono uppercase tracking-wider">
                                        Direct Email
                                    </span>
                                </div>

                                <h3 style={{ color: colors.text }} className="text-2xl font-bold mb-2">
                                    Kirim Pesan Langsung
                                </h3>
                                <p style={{ color: colors.textSecondary }} className="text-sm leading-relaxed mb-6">
                                    Salin alamat email saya atau buka langsung di aplikasi Gmail kamu untuk mulai berdiskusi.
                                </p>

                                {/* Input Style Display Box */}
                                <div
                                    style={{ backgroundColor: isDark ? 'rgba(0,0,0,0.25)' : 'rgba(0,0,0,0.03)', borderColor: colors.border }}
                                    className="border p-3.5 rounded-2xl flex items-center justify-between gap-3 mb-8"
                                >
                                    <span style={{ color: colors.text }} className="text-xs sm:text-sm font-mono truncate px-2">
                                        {emailValue}
                                    </span>

                                    <button
                                        onClick={handleCopyEmail}
                                        style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : '#ffffff', borderColor: colors.border, color: colors.text }}
                                        className="border px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 hover:border-[#80CBC4] transition-all cursor-pointer flex-shrink-0 shadow-sm active:scale-95"
                                    >
                                        {copied ? (
                                            <>
                                                <span className="text-emerald-500 font-bold">✓</span>
                                                Tersalin
                                            </>
                                        ) : (
                                            <>
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 012-2h2a2 2 0 012-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                                                </svg>
                                                Salin Email
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Main CTA Button */}
                            <a
                                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${emailValue}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ backgroundColor: colors.accent, color: '#000000' }}
                                className="w-full py-3.5 px-6 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all hover:opacity-90 hover:scale-[1.01] shadow-md active:scale-95"
                            >
                                Buka Aplikasi Gmail
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* SISI KANAN: STACK KARTU SOSIAL MEDIA (lg:col-span-5) */}
                    <div className="lg:col-span-5 flex flex-col gap-4">
                        <div className="p-2">
                            <h4 style={{ color: colors.text }} className="text-sm font-bold tracking-wide uppercase mb-1">
                                Media Sosial & Repositori
                            </h4>
                            <p style={{ color: colors.textSecondary }} className="text-xs">
                                Temukan saya di platform berikut untuk koneksi lebih lanjut.
                            </p>
                        </div>

                        {socialLinks.map((link, idx) => (
                            <a
                                key={idx}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ backgroundColor: colors.card, borderColor: colors.border }}
                                className="border p-5 rounded-3xl flex items-center justify-between shadow-sm hover:border-[#80CBC4] transition-all duration-300 group hover:-translate-y-1"
                            >
                                <div className="flex items-center gap-4">
                                    <div
                                        style={{
                                            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
                                            color: link.color
                                        }}
                                        className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110 shadow-inner"
                                    >
                                        {link.icon}
                                    </div>
                                    <div>
                                        <h4 style={{ color: colors.text }} className="text-base font-bold group-hover:text-[#80CBC4] transition-colors flex items-center gap-1.5">
                                            {link.name}
                                        </h4>
                                        <p style={{ color: colors.textSecondary }} className="text-xs mt-0.5">
                                            {link.desc}
                                        </p>
                                    </div>
                                </div>

                                <div
                                    style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)', color: colors.text }}
                                    className="w-9 h-9 rounded-xl flex items-center justify-center opacity-70 group-hover:opacity-100 group-hover:bg-[#80CBC4] group-hover:text-black transition-all"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </div>
                            </a>
                        ))}
                    </div>

                </div>

            </div>
        </section>
    );
}