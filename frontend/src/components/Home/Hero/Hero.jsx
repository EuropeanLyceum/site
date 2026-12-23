'use client';
import { useState } from "react";
import Link from "next/link";
import Image from '@/components/shared/SafeImage';
import { Box, Typography, Container, Skeleton, Button, alpha } from "@mui/material";
import ThreeSixtyRounded from "@mui/icons-material/ThreeSixtyRounded";
import NewspaperRounded from "@mui/icons-material/NewspaperRounded";
import firebird from "@/assets/photos/firebird/firebird.webp";
import { brand } from "@/theme";

export default function Hero({ t, locale, data }) {
    const [open, setOpen] = useState(false);
    const isEn = locale === 'en';

    const title = (isEn ? (data?.titleEn || data?.titleUk) : data?.titleUk) || t("welcome");
    const description = isEn ? (data?.contentEn || data?.contentUk) : data?.contentUk;

    return (
        <Box component="section" aria-labelledby="hero-title" sx={{
            position: "relative",
            overflow: "hidden",
            color: "#fff",
            background: `radial-gradient(120% 90% at 85% 100%, #2A3FC4 0%, ${brand.ink} 55%, #070F3D 100%)`,
        }}>
            {/* Жар-птиця з м'яким світінням; на телефонах прихована, щоб не заважати тексту */}
            <Box aria-hidden sx={{
                display: { xs: "none", md: "block" },
                position: "absolute", right: { md: "4%", lg: "9%" }, bottom: { md: 40, lg: 56 },
                width: { md: 300, lg: 360 }, pointerEvents: "none",
                // short laptop screens (e.g. 1280x720): smaller bird so the stats card stays in view
                ['@media (min-width:900px) and (max-height:820px)']: { width: 260, bottom: 32 },
                "&::before": {
                    content: '""', position: "absolute", inset: "-25%", zIndex: -1,
                    background: "radial-gradient(closest-side, rgba(243,111,33,0.35), rgba(243,111,33,0))",
                },
            }}>
                <Image src={firebird} alt="" sizes="360px" style={{ width: "100%", height: "auto" }} />
            </Box>

            <Container maxWidth="lg" sx={{ position: "relative", pt: { xs: 7, md: 12 }, pb: { xs: 10, md: 16 }, ['@media (min-width:900px) and (max-height:820px)']: { pt: 6, pb: 11 } }}>
                <Box sx={{ maxWidth: { md: 600, lg: 640 } }}>
                    <Typography id="hero-title" variant="h1" sx={{ color: "#fff", fontSize: "clamp(2.4rem, min(1.6rem + 3.4vw, 8vh), 4.4rem)", mb: 3 }}>
                        {data ? title : <Skeleton sx={{ bgcolor: alpha("#fff", 0.15) }} width="80%" />}
                    </Typography>

                    {data ? (
                        description && (
                            <Box sx={{ mb: 4 }}>
                                <Typography
                                    id="hero-desc"
                                    sx={{
                                        color: alpha("#fff", 0.82), fontSize: { xs: 16, md: 18 }, lineHeight: 1.7, whiteSpace: "pre-line",
                                        ...(!open && { display: "-webkit-box", WebkitLineClamp: 4, WebkitBoxOrient: "vertical", overflow: "hidden" }),
                                    }}
                                >
                                    {description}
                                </Typography>
                                {description.length > 260 && (
                                    <Box component="button" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="hero-desc"
                                         sx={{ mt: 1, p: 0, border: 0, background: "none", color: brand.gold, font: "inherit", fontWeight: 600, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: 4 }}>
                                        {open ? t("collapse") : t("readFull")}
                                    </Box>
                                )}
                            </Box>
                        )
                    ) : (
                        <Box sx={{ mb: 4 }}>
                            <Skeleton sx={{ bgcolor: alpha("#fff", 0.1) }} />
                            <Skeleton sx={{ bgcolor: alpha("#fff", 0.1) }} width="85%" />
                            <Skeleton sx={{ bgcolor: alpha("#fff", 0.1) }} width="60%" />
                        </Box>
                    )}

                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
                        <Button component={Link} href="/features/virtual-tour" variant="contained" color="secondary" size="large" startIcon={<ThreeSixtyRounded />}>
                            {t("heroTour")}
                        </Button>
                        <Button component={Link} href="/news" variant="outlined" size="large" startIcon={<NewspaperRounded />}
                                sx={{ color: "#fff", borderColor: alpha("#fff", 0.4), "&:hover": { borderColor: "#fff", bgcolor: alpha("#fff", 0.08) } }}>
                            {t("heroNews")}
                        </Button>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}
