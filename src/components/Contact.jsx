import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function Contact() {
    const { isDark, colors } = useTheme();

    // Ubah link di bawah ini dengan akun asli lu sendiri
    const contactLinks = [
        {
            name: 'Email',
            value: 'satriaariefwibowo@gmail.com',
            href: 'https://mail.google.com/mail/?view=cm&fs=1&to=satriaariefwibowo@gmail.com',
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L22 8m-9 11h-3a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v10a2 2 0 01-2 2z" />
                </svg>
            ),
            color: '#EA4335',
        },
        {
            name: 'GitHub',
            value: 'github.com/SATRIA475', // Ubah ke username github lu
            href: 'https://github.com/SATRIA475', // Ubah ke link profil github lu
            icon: (
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 11.997c0-6.627-5.373-12-12-12" />
                </svg>
            ),
            color: isDark ? '#ffffff' : '#24292e',
        },
        {
            name: 'LinkedIn',
            value: 'Satria Arief Wibowo', // Ubah ke nama LinkedIn lu
            href: 'https://linkedin.com', // Ubah ke link profil linkedin lu
            icon: (
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
            ),
            color: '#0077B5', // Warna khas LinkedIn
        }
    ];

    return (
        <section
            id="contact"
            style={{ backgroundColor: colors.bg }}
            className="py-24 px-6 transition-colors duration-300 relative overflow-hidden"
        >
            <div className="max-w-4xl mx-auto text-center">
                {/* Header */}
                <span style={{ color: colors.accent }} className="text-sm font-bold tracking-widest uppercase">
                    Hubungi Saya
                </span>
                <h2 style={{ color: colors.text }} className="text-3xl md:text-4xl font-extrabold mt-2 mb-4 tracking-tight transition-colors">
                    Tertarik Untuk Bekerja Sama?
                </h2>
                <p style={{ color: colors.textSecondary }} className="text-sm max-w-lg mx-auto mb-12 leading-relaxed">
                    Saya selalu terbuka untuk mendiskusikan proyek baru, ide desain kreatif, atau peluang karir sebagai software developer.
                </p>

                {/* Grid Kontak */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {contactLinks.map((link, idx) => (
                        <a
                            key={idx}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                backgroundColor: isDark ? colors.card : colors.cardHover,
                                borderColor: colors.border
                            }}
                            className="border p-6 rounded-2xl flex flex-col items-center justify-center transition-all duration-300 group hover:scale-105 hover:shadow-lg cursor-pointer"
                        >
                            {/* Icon Bulat */}
                            <div
                                style={{
                                    backgroundColor: isDark ? 'rgba(251, 248, 239, 0.05)' : 'rgba(16, 42, 22, 0.05)',
                                    color: link.color
                                }}
                                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all group-hover:scale-110"
                            >
                                {link.icon}
                            </div>

                            {/* Teks */}
                            <span style={{ color: colors.text }} className="text-base font-bold mb-1">
                                {link.name}
                            </span>
                            <span style={{ color: colors.textSecondary }} className="text-xs break-all px-2 block group-hover:text-[#80CBC4] transition-colors">
                                {link.value}
                            </span>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}