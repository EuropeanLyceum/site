'use client';
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from '@/components/shared/SafeImage';
import { Box, Container, Typography, Skeleton, Button, alpha } from "@mui/material";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import logo from "@/assets/photos/icons/logo_without_background.webp";
import { brand } from "@/theme";

const strip = (html = "") => html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

export default function LatestNews({ t, locale }) {
    const [items, setItems] = useState(null);
    const isEn = locale === "en";

    useEffect(() => {
        fetch("/admin/api/admin/content?type=NEWS&limit=3&page=1")
            .then((r) => r.json())
            .then((j) => setItems(j.data || []))
            .catch(() => setItems([]));
    }, []);

    if (items && items.length === 0) return null;

    return (
        <Box component="section" aria-labelledby="latest-news" sx={{ pt: { xs: 8, md: 12 } }}>
            <Container maxWidth="lg">
                <Box sx={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 2, mb: { xs: 3, md: 4 }, flexWrap: "wrap" }}>
                    <Typography id="latest-news" variant="h2" sx={{ color: brand.ink }}>{t("latestNews")}</Typography>
                    <Button component={Link} href="/news" endIcon={<ArrowForwardRounded />} sx={{ color: brand.royal, px: 1.5 }}>
                        {t("allNews")}
                    </Button>
                </Box>

                <Box sx={{ display: "grid", gap: { xs: 2, md: 3 }, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(3, 1fr)" } }}>
                    {(items || [0, 1, 2]).map((it, i) => {
                        if (!items) return (
                            <Box key={i} sx={{ borderRadius: "20px", overflow: "hidden", bgcolor: "#fff", border: `1px solid ${brand.line}` }}>
                                <Skeleton variant="rectangular" sx={{ aspectRatio: "16/10", height: "auto" }} />
                                <Box sx={{ p: 2.5 }}><Skeleton width="40%" /><Skeleton /><Skeleton width="70%" /></Box>
                            </Box>
                        );
                        const title = isEn ? (it.titleEn || it.titleUk) : it.titleUk;
                        const text = strip(isEn ? (it.textEn || it.textUk) : it.textUk);
                        const photo = (it.photoGallery || []).find(Boolean);
                        const date = new Date(it.publicationDate || it.createdAt);
                        return (
                            <Box key={it.id} component={Link} prefetch={false} href="/news" sx={{
                                display: "flex", flexDirection: "column", textDecoration: "none", color: "inherit",
                                bgcolor: "#fff", borderRadius: "20px", overflow: "hidden", border: `1px solid ${brand.line}`,
                                transition: "box-shadow 0.25s, transform 0.25s, border-color 0.25s",
                                "&:hover, &:focus-visible": { transform: "translateY(-3px)", borderColor: alpha(brand.royal, 0.25), boxShadow: `0 20px 40px ${alpha(brand.ink, 0.1)}` },
                                "&:hover img": { transform: "scale(1.04)" },
                            }}>
                                <Box sx={{ position: "relative", aspectRatio: "16/10", overflow: "hidden", bgcolor: photo ? brand.ink : brand.paper }}>
                                    {photo
                                        ? <Image src={photo} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" style={{ objectFit: "cover", transition: "transform 0.6s" }} />
                                        : <Image src={logo} alt="" fill sizes="200px" style={{ objectFit: "contain", padding: "18%", opacity: 0.9 }} />}
                                </Box>
                                <Box sx={{ p: { xs: 2.5, md: 3 }, display: "flex", flexDirection: "column", gap: 1, flex: 1 }}>
                                    <Typography component="time" dateTime={date.toISOString()} sx={{ fontSize: 13.5, fontWeight: 600, color: brand.sun }}>
                                        {date.toLocaleDateString(isEn ? "en-GB" : "uk-UA", { day: "numeric", month: "long", year: "numeric" })}
                                    </Typography>
                                    <Typography variant="h5" component="h3" sx={{
                                        color: brand.ink, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden",
                                    }}>
                                        {title}
                                    </Typography>
                                    {text && (
                                        <Typography sx={{ color: "text.secondary", fontSize: 15, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                                            {text}
                                        </Typography>
                                    )}
                                </Box>
                            </Box>
                        );
                    })}
                </Box>
            </Container>
        </Box>
    );
}
