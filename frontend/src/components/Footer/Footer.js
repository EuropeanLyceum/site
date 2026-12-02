'use client';
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from '@/components/shared/SafeImage';
import { Box, Container, Grid, Typography, Skeleton, alpha } from "@mui/material";
import PlaceRounded from "@mui/icons-material/PlaceRounded";
import PhoneRounded from "@mui/icons-material/PhoneRounded";
import MailRounded from "@mui/icons-material/MailRounded";
import { useTranslation } from "@/contexts/TranslationProvider";
import { brand } from "@/theme";
import { getNav } from "@/components/Header/nav";
import SunRise from "@/components/shared/SunRise";

import logo from "@/assets/photos/icons/header_lyceum_logo.png";
import instagramImage from "@/assets/photos/icons/Instagram-logo.png";
import youTubeImage from "@/assets/photos/icons/YouTube-logo.png";
import facebookImage from "@/assets/photos/icons/Facebook-icon.png";
import telegramImage from "@/assets/photos/icons/icons8-telegram-48.png";

const DEFAULT_SOCIALS = [
    { key: "instagram", href: "https://www.instagram.com/european_lyceum_" },
    { key: "youtube", href: "https://www.youtube.com/c/SolarTVLubny" },
    { key: "facebook", href: "https://www.facebook.com/share/19q3p763W2/" },
    { key: "telegram", href: "https://t.me/european_infobot" },
];
const ICONS = { instagram: instagramImage, youtube: youTubeImage, facebook: facebookImage, telegram: telegramImage };
const LABELS = { instagram: "Instagram", youtube: "YouTube", facebook: "Facebook", telegram: "Telegram" };

const linkSx = {
    color: alpha('#fff', 0.72), textDecoration: 'none', fontSize: 15, lineHeight: 1.5,
    transition: 'color 0.15s', '&:hover': { color: '#fff' }
};
const headSx = { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: '#fff', mb: 2 };

const Footer = () => {
    const { t, locale } = useTranslation("footer");
    const { t: tNav } = useTranslation("header");
    const [stats, setStats] = useState(null);
    const isEn = locale === 'en';

    useEffect(() => {
        fetch('/admin/api/admin/lyceumStats/1')
            .then(res => res.json())
            .then(data => { if (!data.error) setStats(data); })
            .catch(err => console.error("Footer fetch error:", err));
    }, []);

    const fromDb = stats?.socialLinks && typeof stats.socialLinks === 'object'
        ? Object.entries(stats.socialLinks).filter(([, href]) => typeof href === 'string' && href.trim()).map(([key, href]) => ({ key: key.toLowerCase(), href }))
        : [];
    const socials = fromDb.length ? fromDb : DEFAULT_SOCIALS;

    const nav = getNav(tNav);
    // Columns: the three sections people look for most in the footer
    const columns = [nav[0], nav[3], nav[6]].filter(Boolean);
    const quick = [nav[1], nav[2]].filter(Boolean);

    const name = stats ? (isEn ? (stats.nameEn || stats.name) : stats.name) : (isEn ? 'Academic European Lyceum' : 'Академічний ліцей «Європейський»');
    const quote = stats ? (isEn ? (stats.quoteEn || stats.quoteUk) : stats.quoteUk) : null;
    const phone = stats?.phone || "(053) 617-08-38";
    const email = stats?.email || "schoolsuncity@ukr.net";

    return (
        <Box component="footer" sx={{ position: 'relative', overflow: 'hidden', background: brand.ink, color: '#fff', mt: 'auto' }}>
            <SunRise rays={20} style={{ position: 'absolute', right: '-8%', bottom: 0, width: 'min(640px, 80vw)', opacity: 0.35, pointerEvents: 'none' }} />

            <Container maxWidth="lg" sx={{ position: 'relative', pt: { xs: 7, md: 10 }, pb: 4 }}>
                <Grid container spacing={{ xs: 5, md: 6 }}>
                    {/* Бренд + соцмережі */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
                            <Box sx={{ width: 52, height: 52, position: 'relative', borderRadius: '14px', overflow: 'hidden', bgcolor: '#fff', flexShrink: 0 }}>
                                <Image src={logo} alt="" fill sizes="52px" style={{ objectFit: 'contain' }} />
                            </Box>
                            <Typography sx={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, lineHeight: 1.2 }}>
                                {name}
                            </Typography>
                        </Box>
                        {quote && (
                            <Typography sx={{ color: brand.gold, fontWeight: 600, mb: 3, maxWidth: 320 }}>{quote}</Typography>
                        )}
                        <Typography sx={{ ...headSx, mb: 1.5 }}>{t("followUs")}</Typography>
                        <Box sx={{ display: 'flex', gap: 1.25 }}>
                            {socials.map(({ key, href }) => (
                                <Box
                                    key={key}
                                    component="a"
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={LABELS[key] || key}
                                    sx={{
                                        width: 44, height: 44, borderRadius: '12px', display: 'grid', placeItems: 'center',
                                        bgcolor: alpha('#fff', 0.08), border: `1px solid ${alpha('#fff', 0.1)}`,
                                        transition: 'background 0.2s, transform 0.2s',
                                        '&:hover': { bgcolor: alpha('#fff', 0.16), transform: 'translateY(-2px)' }
                                    }}
                                >
                                    <Image src={ICONS[key] || facebookImage} alt="" width={24} height={24} style={{ objectFit: 'contain' }} />
                                </Box>
                            ))}
                        </Box>
                    </Grid>

                    {/* Колонки навігації */}
                    {columns.map((col) => (
                        <Grid key={col.title} size={{ xs: 6, sm: 4, md: 'grow' }}>
                            <Typography component="h2" sx={headSx}>{col.title}</Typography>
                            <Box component="ul" sx={{ listStyle: 'none', display: 'grid', gap: 1.1 }}>
                                {col.sub.slice(0, 5).map((s) => (
                                    <li key={s.href}>
                                        <Box component={s.external ? 'a' : Link} href={s.href}
                                             {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                             sx={linkSx}>
                                            {s.label}
                                        </Box>
                                    </li>
                                ))}
                                {col === columns[0] && quick.map((q) => (
                                    <li key={q.href}><Box component={Link} href={q.href} sx={linkSx}>{q.title}</Box></li>
                                ))}
                            </Box>
                        </Grid>
                    ))}

                    {/* Контакти */}
                    <Grid size={{ xs: 12, sm: 'grow', md: 3 }}>
                        <Typography component="h2" sx={headSx}>{t("contacts")}</Typography>
                        <Box sx={{ display: 'grid', gap: 1.5 }}>
                            <Box sx={{ display: 'flex', gap: 1.25, alignItems: 'flex-start' }}>
                                <PlaceRounded sx={{ color: brand.sun, fontSize: 20, mt: 0.25 }} />
                                <Typography component="address" sx={{ fontStyle: 'normal', color: alpha('#fff', 0.8), fontSize: 15 }}>
                                    {stats ? (isEn ? (stats.addressEn || stats.addressUk) : stats.addressUk) : <Skeleton sx={{ bgcolor: alpha('#fff', 0.15) }} width={180} />}
                                </Typography>
                            </Box>
                            <Box component="a" href={`tel:${phone.replace(/[^\d+]/g, '')}`} sx={{ ...linkSx, display: 'flex', gap: 1.25, alignItems: 'center' }}>
                                <PhoneRounded sx={{ color: brand.sun, fontSize: 20 }} />{phone}
                            </Box>
                            <Box component="a" href={`mailto:${email}`} sx={{ ...linkSx, display: 'flex', gap: 1.25, alignItems: 'center', wordBreak: 'break-all' }}>
                                <MailRounded sx={{ color: brand.sun, fontSize: 20 }} />{email}
                            </Box>
                        </Box>
                    </Grid>
                </Grid>

                <Box sx={{ mt: { xs: 6, md: 8 }, pt: 3, borderTop: `1px solid ${alpha('#fff', 0.1)}`, display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'space-between', color: alpha('#fff', 0.55), fontSize: 14 }}>
                    <span>© {new Date().getFullYear()} {name}</span>
                    <span>{isEn ? 'Lubny, Poltava region' : 'Лубни, Полтавська область'}</span>
                </Box>
            </Container>
        </Box>
    );
};

export default Footer;
