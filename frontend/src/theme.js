'use client';
import { createTheme, alpha } from '@mui/material/styles';

// Brand tokens: "Місто Сонця" — deep navy sky, royal blue brand, sunrise orange, gold only for sun rays.
export const brand = {
    ink: '#0B1A5C',
    royal: '#1E33B5',
    sun: '#F36F21',
    gold: '#FFB547',
    paper: '#F5F7FC',
    line: '#E3E8F4',
    text: '#1A2247',
    muted: '#5A6385',
};

const display = 'var(--font-display), "Montserrat Alternates", sans-serif';
const body = 'var(--font-body), "Onest", system-ui, sans-serif';

const theme = createTheme({
    palette: {
        primary: { main: brand.royal, dark: brand.ink, contrastText: '#fff' },
        // Ink text on sun orange: white would be ~3:1, ink is ~5:1 (WCAG AA)
        secondary: { main: brand.sun, contrastText: brand.ink },
        background: { default: brand.paper, paper: '#fff' },
        text: { primary: brand.text, secondary: brand.muted },
        divider: brand.line,
    },
    // MUI default: older pages use numeric sx radii (borderRadius: 8 = 8 x 4px); 14 blew them up to 112px
    shape: { borderRadius: 4 },
    typography: {
        fontFamily: body,
        fontSize: 15,
        // Major-third scale; display face only on headings, sentence case
        h1: { fontFamily: display, fontWeight: 800, fontSize: 'clamp(2rem, 1.4rem + 2.6vw, 3.6rem)', lineHeight: 1.08, letterSpacing: '-0.01em' },
        h2: { fontFamily: display, fontWeight: 800, fontSize: 'clamp(1.6rem, 1.25rem + 1.6vw, 2.5rem)', lineHeight: 1.15 },
        h3: { fontFamily: display, fontWeight: 700, fontSize: 'clamp(1.35rem, 1.15rem + 0.9vw, 1.95rem)', lineHeight: 1.2 },
        h4: { fontFamily: display, fontWeight: 700, fontSize: '1.5rem', lineHeight: 1.25 },
        h5: { fontFamily: display, fontWeight: 700, fontSize: '1.25rem', lineHeight: 1.3 },
        h6: { fontFamily: display, fontWeight: 700, fontSize: '1.1rem', lineHeight: 1.35 },
        body1: { fontSize: '1.0625rem', lineHeight: 1.65 },
        body2: { fontSize: '0.95rem', lineHeight: 1.6 },
        button: { fontWeight: 600, textTransform: 'none', letterSpacing: 0 },
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: { backgroundColor: brand.paper, color: brand.text },
                a: { color: brand.royal },
            },
        },
        MuiButton: {
            defaultProps: { disableElevation: true },
            styleOverrides: {
                root: { borderRadius: 999, paddingInline: 22, paddingBlock: 10 },
                sizeLarge: { paddingInline: 28, paddingBlock: 13, fontSize: '1rem' },
            },
        },
        MuiPaper: { styleOverrides: { rounded: { borderRadius: 18 } } },
        MuiCard: {
            styleOverrides: {
                root: { borderRadius: 18, border: `1px solid ${brand.line}`, boxShadow: `0 1px 2px ${alpha(brand.ink, 0.04)}` },
            },
        },
        MuiAccordion: {
            styleOverrides: {
                root: {
                    border: `1px solid ${brand.line}`, boxShadow: 'none',
                    '&::before': { display: 'none' },
                    '&.Mui-expanded': { borderColor: alpha(brand.royal, 0.35) },
                },
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    borderRadius: 12, backgroundColor: '#fff',
                    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: alpha(brand.royal, 0.5) },
                },
                notchedOutline: { borderColor: brand.line },
            },
        },
        MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
        MuiTooltip: { styleOverrides: { tooltip: { backgroundColor: brand.ink, fontSize: 13 } } },
    },
});

export default theme;
