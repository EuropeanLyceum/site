'use client';
import { useState } from "react";
import Link from "next/link";
import Image from '@/components/shared/SafeImage';
import { Box, Typography, Container, Skeleton, Button, alpha } from "@mui/material";
import ThreeSixtyRounded from "@mui/icons-material/ThreeSixtyRounded";
import NewspaperRounded from "@mui/icons-material/NewspaperRounded";
import SunRise from "@/components/shared/SunRise";
import firebird from "@/assets/photos/firebird/firebird.png";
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
            {/* Сонце, що сходить, і Жар-птиця: головний образ «Міста Сонця» */}
            <Box aria-hidden sx={{
                position: "absolute", right: { xs: "-30%", md: "-6%" }, bottom: 0,
                width: { xs: "130%", md: "62%" }, maxWidth: 980, pointerEvents: "none",
                opacity: { xs: 0.45, md: 1 },
            }}>
                <SunRise rays={30} rings={3} style={{ width: "100%", display: "block" }} />
                <Box sx={{
                    position: "absolute", left: "50%", bottom: "26%", width: "34%", transform: "translateX(-50%)",
                    filter: "drop-shadow(0 18px 40px rgba(243,111,33,0.45))",
                    animation: "hover-bird 7s ease-in-out infinite",
                    "@keyframes hover-bird": { "0%,100%": { transform: "translate(-50%, 0)" }, "50%": { transform: "translate(-50%, -10px)" } },
                }}>
                    <Image src={firebird} alt="" priority sizes="(max-width: 900px) 40vw, 320px" style={{ width: "100%", height: "auto" }} />
                </Box>
            </Box>

            <Container maxWidth="lg" sx={{ position: "relative", pt: { xs: 7, md: 12 }, pb: { xs: 10, md: 16 } }}>
                <Box sx={{ maxWidth: { md: 600, lg: 640 } }}>
                    <Typography id="hero-title" variant="h1" sx={{ color: "#fff", fontSize: "clamp(2.4rem, 1.6rem + 3.4vw, 4.4rem)", mb: 3 }}>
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
