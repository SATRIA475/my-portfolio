import { createContext, useState, useContext } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [isDark, setIsDark] = useState(true);

    const toggleTheme = () => {
        setIsDark(!isDark);
    };

    const theme = {
        isDark,
        toggleTheme,
        // Light mode dengan warna kustom pilihan Satria
        light: {
            bg: '#FBF8EF',            // Warm Cream
            text: '#102A16',          // Gelap alami agar kontras
            textSecondary: '#345042',
            textTertiary: '#4a5e52',
            border: '#B4EBE6',        // Soft Mint
            borderLight: '#B4EBE6/30',
            accent: '#80CBC4',        // Pastel Teal
            accentLight: '#B4EBE6',
            accent2: '#FFB433',       // Soft Amber
            card: '#FFFFFF',
            cardHover: '#F5F3ED',
            overlay: 'rgba(16, 42, 22, 0.8)',
        },
        // Dark mode colors
        dark: {
            bg: '#0f172e',
            text: '#ffffff',
            textSecondary: '#cbd5e1',
            textTertiary: '#94a3b8',
            border: '#1e293b',
            borderLight: '#1e293b/50',
            accent: '#80CBC4',
            accentLight: '#B4EBE6',
            accent2: '#FFB433',
            card: '#1e293b',
            cardHover: '#334155',
            overlay: 'rgba(15, 23, 46, 0.9)',
        },
    };

    const colors = isDark ? theme.dark : theme.light;

    return (
        <ThemeContext.Provider value={{ isDark, toggleTheme, colors, theme }}>
            {children}
        </ThemeContext.Provider>
    );
}

// Fungsi ini WAJIB ada di paling bawah agar tidak memicu error di image_1fc784.png
export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
}