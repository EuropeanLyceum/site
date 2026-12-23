import { Montserrat_Alternates, Onest } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import ThemeRegistry from "@/components/ThemeRegistry";
import { TranslationProvider } from "@/contexts/TranslationProvider";
import {Box} from "@mui/material";

// Display: brand face for headings only
const montserratAlternates = Montserrat_Alternates({
  weight: ["700", "800"], // 900 in styles renders as 800; fewer files to download
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-display",
});

// Body: Onest (Ukrainian-designed, readable Cyrillic)
const onest = Onest({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-body",
});

export const metadata = {
  // title: rendered by Header, which knows the page and the language
  description: "Офіційний сайт Академічного ліцею 'Європейський' Лубенської міської ради (Academic European lyceum LMR). Новини та інформація про ліцей.",
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
  keywords: ['академічний ліцей європейський лубни', 'академічний ліцей європейський лубни сайт',
    'школа 6 лубни', 'школа 6 лубни сайт', 'європейський ліцей сайт', 'академічний ліцей європейський сайт',
    'європейський ліцей', 'лубни освіта', 'academic lyceum european', 'european lyceum',
    'academic lyceum european site', 'european lyceum site'],
};

export const viewport = {
  themeColor: "#0B1A5C",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uk">
      <body className={`${montserratAlternates.variable} ${onest.variable}`}>
        <ThemeRegistry>
          <TranslationProvider>
            <Box className="pageWrapper">
              <a href="#main" className="skip-link">Перейти до змісту</a>
              <Header />
              <Box component="main" id="main" sx={{ flex: 1 }}>{children}</Box>
              <Footer />
            </Box>
          </TranslationProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
