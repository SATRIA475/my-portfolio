import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function Contact() {
    const { isDark, colors } = useTheme();
    const [copied, setCopied] = useState(false);
    const [emailHovered, setEmailHovered] = useState(false);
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
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 11.997c0-6.627-5.373-12-12-12" />
                </svg>
            ),
            color: isDark ? '#ffffff' : '#24292e',
            desc: 'Lihat repositori source code & proyek',
            gradient: 'from-gray-500 to-gray-700'
        },
        {
            name: 'LinkedIn',
            value: 'Satria Arief Wibowo',
            href: 'https://linkedin.com',
            icon: (
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
            ),
            color: '#0077B5',
            desc: 'Terhubung secara profesional',
            gradient: 'from-blue-500 to-blue-700'
        },
        {
            name: 'Instagram',
            value: '@satria.aw',
            href: 'https://instagram.com/sat_satriaa27',
            icon: (
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
            ),
            color: '#E4405F',
            desc: 'Follow untuk update terbaru',
            gradient: 'from-pink-500 via-red-500 to-yellow-500'
        }
    ];

    return (
        <section
            id="contact"
            style={{ backgroundColor: colors.bg }}
            className="py-20 md:py-28 px-6 transition-colors duration-300 relative overflow-hidden"
        >
            {/* Enhanced Background Effects */}
            <div
                style={{ backgroundColor: colors.accent }}
                className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-[160px] opacity-[0.15] pointer-events-none animate-pulse"
            />
            <div
                style={{ backgroundColor: colors.accent2 }}
                className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-[140px] opacity-[0.12] pointer-events-none"
            />
            
            {/* Decorative Grid Pattern */}
            <div 
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, ${colors.text} 1px, transparent 0)`,
                    backgroundSize: '40px 40px'
                }}
            />

            <div className="max-w-7xl mx-auto relative z-10">

                {/* Enhanced Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
                    <div 
                        className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border mb-6 shadow-sm backdrop-blur-sm" 
                        style={{ 
                            borderColor: colors.border, 
                            backgroundColor: isDark ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.8)' 
                        }}
                    >
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                        </span>
                        <span style={{ color: colors.accent }} className="text-xs font-bold tracking-widest uppercase">
                            Available For Work
                        </span>
                    </div>
                    <h2 
                        style={{ color: colors.text }} 
                        className="text-4xl md:text-6xl font-extrabold tracking-tight transition-colors mb-5 leading-tight"
                    >
                        Mari Berkolaborasi!
                    </h2>
                    <p 
                        style={{ color: colors.textSecondary }} 
                        className="text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
                    >
                        Saya selalu terbuka untuk mendiskusikan proyek baru, ide kreatif, atau peluang karir sebagai software developer. Hubungi saya langsung via email atau media sosial.
                    </p>
                </div>

                {/* Enhanced Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-stretch">

                    {/* LEFT SIDE: Main Email Card (lg:col-span-7) */}
                    <div className="lg:col-span-7 flex">
                        <div
                            style={{ 
                                backgroundColor: colors.card, 
                                borderColor: colors.border 
                            }}
                            className="border-2 p-8 md:p-10 rounded-3xl flex flex-col justify-between w-full shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
                            onMouseEnter={() => setEmailHovered(true)}
                            onMouseLeave={() => setEmailHovered(false)}
                        >
                            {/* Animated Top Accent Bar */}
                            <div 
                                style={{ backgroundColor: colors.accent }} 
                                className={`absolute top-0 left-0 right-0 h-1.5 transition-all duration-500 ${emailHovered ? 'h-2' : ''}`}
                            />

                            {/* Hover Gradient Effect */}
                            <div 
                                style={{ 
                                    background: `radial-gradient(circle at 50% 0%, ${colors.accent}20, transparent 70%)` 
                                }}
                                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                            />

                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-10">
                                    {/* Enhanced Gmail Logo */}
                                    <div className="relative">
                                        <div 
                                            className="absolute inset-0 bg-gradient-to-br from-blue-400 to-red-400 rounded-2xl blur-md opacity-30 group-hover:opacity-50 transition-opacity"
                                        />
                                        <div className="relative w-16 h-16 rounded-2xl bg-white border-2 border-slate-200/80 shadow-lg flex items-center justify-center p-3.5 transform group-hover:scale-110 transition-transform duration-300">
                                            <svg viewBox="0 0 24 24" className="w-full h-full">
                                                <path fill="#4285F4" d="M20 18h-2V9.25L12 13.5 6 9.25V18H4c-1.1 0-2-.9-2-2V7c0-1.1.9-2 2-2h1.5l6.5 4.75L18.5 5H20c1.1 0 2 .9 2 2v9c0 1.1-.9 2-2 2z" />
                                                <path fill="#34A853" d="M4 18h2V9.25L4 7.75V18z" />
                                                <path fill="#EA4335" d="M20 7v2.25L12 13.5 4 9.25V7l8 5.75L20 7z" />
                                                <path fill="#FBBC04" d="M18 18h2V7.75l-2 1.5V18z" />
                                            </svg>
                                        </div>
                                    </div>
                                    <span 
                                        style={{ color: colors.textTertiary || colors.textSecondary }} 
                                        className="text-xs font-mono uppercase tracking-wider bg-opacity-50 px-3 py-1.5 rounded-lg"
                                        style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)' }}
                                    >
                                        Direct Email
                                    </span>
                                </div>

                                <h3 
                                    style={{ color: colors.text }} 
                                    className="text-2xl md:text-3xl font-bold mb-3 leading-tight"
                                >
                                    Kirim Pesan Langsung
                                </h3>
                                <p 
                                    style={{ color: colors.textSecondary }} 
                                    className="text-sm md:text-base leading-relaxed mb-8"
                                >
                                    Salin alamat email saya atau buka langsung di aplikasi Gmail kamu untuk mulai berdiskusi.
                                </p>

                                {/* Enhanced Email Display Box */}
                                <div
                                    style={{ 
                                        backgroundColor: isDark ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.04)', 
                                        borderColor: colors.border 
                                    }}
                                    className="border-2 p-4 rounded-2xl flex items-center justify-between gap-3 mb-8 group/email hover:border-[#80CBC4] transition-all duration-300"
                                >
                                    <div className="flex items-center gap-3 flex-1 min-w-0">
                                        <svg className="w-5 h-5 flex-shrink-0" style={{ color: colors.accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                        <span 
                                            style={{ color: colors.text }} 
                                            className="text-sm md:text-base font-mono truncate"
                                        >
                                            {emailValue}
                                        </span>
                                    </div>

                                    <button
                                        onClick={handleCopyEmail}
                                        style={{ 
                                            backgroundColor: colors.accent,
                                            color: isDark ? '#000' : '#000'
                                        }}
                                        className="px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold flex items-center gap-2 hover:opacity-90 transition-all cursor-pointer flex-shrink-0 shadow-lg active:scale-95 hover:shadow-xl"
                                    >
                                        {copied ? (
                                            <>
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                                <span className="hidden sm:inline">Tersalin!</span>
                                            </>
                                        ) : (
                                            <>
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                                </svg>
                                                <span className="hidden sm:inline">Salin Email</span>
                                                <span className="sm:hidden">Salin</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Enhanced CTA Button */}
                            <a
                                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${emailValue}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ 
                                    backgroundColor: colors.accent, 
                                    color: '#000000' 
                                }}
                                className="relative w-full py-4 px-6 rounded-2xl text-sm md:text-base font-bold flex items-center justify-center gap-2.5 transition-all hover:opacity-90 hover:scale-[1.02] shadow-lg hover:shadow-xl active:scale-95 overflow-hidden group/button z-10"
                            >
                                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover/button:opacity-20 transform -translate-x-full group-hover/button:translate-x-full transition-all duration-700" />
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                                </svg>
                                Buka Aplikasi Gmail
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover/button:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* RIGHT SIDE: Enhanced Social Media Cards (lg:col-span-5) */}
                    <div className="lg:col-span-5 flex flex-col gap-5">
                        <div className="px-1 mb-2">
                            <h4 
                                style={{ color: colors.text }} 
                                className="text-base md:text-lg font-bold tracking-wide mb-2"
                            >
                                Media Sosial & Repositori
                            </h4>
                            <p 
                                style={{ color: colors.textSecondary }} 
                                className="text-sm leading-relaxed"
                            >
                                Temukan saya di platform berikut untuk koneksi lebih lanjut.
                            </p>
                        </div>

                        {socialLinks.map((link, idx) => (
                            <a
                                key={idx}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ 
                                    backgroundColor: colors.card, 
                                    borderColor: colors.border 
                                }}
                                className="border-2 p-6 rounded-3xl flex items-center justify-between shadow-lg hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden"
                            >
                                {/* Hover Gradient Effect */}
                                <div 
                                    className={`absolute inset-0 bg-gradient-to-br ${link.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                                />
                                
                                <div className="flex items-center gap-5 relative z-10">
                                    {/* Enhanced Icon Container */}
                                    <div className="relative">
                                        <div 
                                            style={{ backgroundColor: link.color }}
                                            className="absolute inset-0 rounded-2xl blur-lg opacity-0 group-hover:opacity-40 transition-all duration-300"
                                        />
                                        <div
                                            style={{
                                                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.04)',
                                                color: link.color
                                            }}
                                            className="relative w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-md border-2"
                                            style={{ borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }}
                                        >
                                            {link.icon}
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <h4 
                                            style={{ color: colors.text }} 
                                            className="text-base md:text-lg font-bold group-hover:text-[#80CBC4] transition-colors flex items-center gap-2"
                                        >
                                            {link.name}
                                            <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                        </h4>
                                        <p 
                                            style={{ color: colors.textSecondary }} 
                                            className="text-xs md:text-sm mt-1"
                                        >
                                            {link.desc}
                                        </p>
                                    </div>
                                </div>

                                {/* Enhanced Arrow Button */}
                                <div
                                    className="w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300 border-2 shadow-md group-hover:scale-110 group-hover:rotate-45"
                                    style={{ 
                                        backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)', 
                                        color: colors.text,
                                        borderColor: colors.border
                                    }}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </div>
                            </a>
                        ))}

                        {/* Additional Quick Contact Info Card */}
                        <div
                            style={{ 
                                backgroundColor: colors.card, 
                                borderColor: colors.border 
                            }}
                            className="border-2 border-dashed p-6 rounded-3xl relative overflow-hidden"
                        >
                            <div className="flex items-start gap-4">
                                <div 
                                    style={{ 
                                        backgroundColor: isDark ? 'rgba(128, 203, 196, 0.1)' : 'rgba(128, 203, 196, 0.15)',
                                        color: colors.accent 
                                    }}
                                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                                >
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h5 
                                        style={{ color: colors.text }} 
                                        className="text-sm font-bold mb-1.5"
                                    >
                                        Response Time
                                    </h5>
                                    <p 
                                        style={{ color: colors.textSecondary }} 
                                        className="text-xs leading-relaxed"
                                    >
                                        Biasanya membalas dalam 24 jam di hari kerja. Untuk diskusi urgent, hubungi via email.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}