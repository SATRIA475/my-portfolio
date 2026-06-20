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
            className="py-24 px-6 transition-colors duration-300"
        >
            <div className="max-w-6xl mx-auto">

                {/* CORE STRUCTURE: SPLIT GRID 12 KOLOM */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">

                    {/* SISI KIRI: INFORMASI UTAMA & AKSI EMAIL (lg:col-span-7) */}
                    <div className="lg:col-span-7 flex flex-col gap-6">
                        <div>
                            <span style={{ color: colors.accent }} className="text-xs font-bold tracking-widest uppercase block mb-1">
                                Hubungi Saya
                            </span>
                            <h2 style={{ color: colors.text }} className="text-3xl md:text-5xl font-extrabold tracking-tight transition-colors">
                                Tertarik Untuk Bekerja Sama?
                            </h2>
                            <hr style={{ borderColor: colors.border }} className="mt-4 opacity-40" />
                        </div>

                        <p style={{ color: colors.textSecondary }} className="text-sm md:text-base leading-relaxed opacity-95">
                            Saya selalu terbuka untuk mendiskusikan proyek baru, ide desain kreatif, atau peluang karir sebagai software developer. Silakan hubungi saya melalui platform di bawah ini.
                        </p>

                        {/* Kotak Utama Aksi Email (Gaya Dashboard Box) */}
                        <div
                            style={{ backgroundColor: colors.card, borderColor: colors.border }}
                            className="border p-6 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm mt-2 transition-colors"
                        >
                            <div className="flex items-center gap-4">
                                <div
                                    style={{ backgroundColor: 'rgba(234, 67, 53, 0.1)', color: '#EA4335' }}
                                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L22 8m-9 11h-3a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v10a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                                <div className="overflow-hidden">
                                    <h4 style={{ color: colors.text }} className="text-sm font-bold">(Email)</h4>
                                    <p style={{ color: colors.textSecondary }} className="text-xs truncate font-mono mt-0.5 max-w-[220px] sm:max-w-none">
                                        {emailValue}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 self-end sm:self-center">
                                {/* Tombol Salin */}
                                <button
                                    onClick={handleCopyEmail}
                                    style={{ borderColor: colors.border, color: colors.text }}
                                    className="border h-10 px-4 rounded-xl text-xs font-semibold flex items-center gap-1.5 hover:border-[#80CBC4]/60 transition-all cursor-pointer"
                                >
                                    {copied ? (
                                        <>
                                            <span className="text-emerald-500 font-bold">✓</span>
                                            Tersalin
                                        </>
                                    ) : (
                                        <>
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                                            </svg>
                                            Salin
                                        </>
                                    )}
                                </button>

                                {/* Tombol Buka Aplikasi Mail Direct */}
                                <a
                                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${emailValue}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ borderColor: colors.border, color: colors.text }}
                                    className="border h-10 px-4 rounded-xl text-xs font-semibold flex items-center gap-1.5 hover:border-[#80CBC4]/60 transition-all"
                                >
                                    Kirim
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* SISI KANAN: STACK KARTU SOSIAL MEDIA (lg:col-span-5) */}
                    <div className="lg:col-span-5 flex flex-col gap-4">
                        {socialLinks.map((link, idx) => (
                            <a
                                key={idx}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ backgroundColor: colors.card, borderColor: colors.border }}
                                className="border p-5 rounded-2xl flex items-center justify-between shadow-sm hover:border-[#80CBC4]/50 transition-all duration-300 group hover:scale-[1.01]"
                            >
                                <div className="flex items-center gap-4">
                                    <div
                                        style={{
                                            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.03)',
                                            color: link.color
                                        }}
                                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105"
                                    >
                                        {link.icon}
                                    </div>
                                    <div>
                                        <h4 style={{ color: colors.text }} className="text-sm font-bold group-hover:text-[#80CBC4] transition-colors">
                                            {link.name}
                                        </h4>
                                        <p style={{ color: colors.textTertiary || colors.textSecondary }} className="text-xs mt-0.5">
                                            {link.desc}
                                        </p>
                                    </div>
                                </div>

                                <div style={{ color: colors.textSecondary }} className="opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </a
                            >))}
                    </div>

                </div>

            </div>
        </section>
    );
}