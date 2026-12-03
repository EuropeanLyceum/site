'use client';

import { Box, Typography, Button, alpha } from "@mui/material";
import Image from '@/components/shared/SafeImage';
import CalendarMonthRounded from '@mui/icons-material/CalendarMonthRounded';
import ExpandMoreRounded from '@mui/icons-material/ExpandMoreRounded';
import PhotoLibraryRounded from '@mui/icons-material/PhotoLibraryRounded';
import RichText from "@/components/shared/RichText";
import { brand } from "@/theme";

export default function UndefinedNewsCard({ item, locale, t, isExpanded, onReadMore, onImageClick }) {
    if (!item) return null;

    const isEn = locale === "en";
    const title = isEn ? (item.titleEn || item.title || "No title") : (item.title || "Без заголовка");
    const text = isEn ? (item.textEn || item.text || "") : (item.text || "");

    const photos = Array.isArray(item.images) ? item.images.filter(Boolean) : [];
    const hasPhotos = photos.length > 0;
    const thumbs = isExpanded ? photos.slice(1, 7) : [];
    const openLabel = (i) => (isEn ? `Open photo ${i + 1} of ${photos.length}` : `Відкрити фото ${i + 1} з ${photos.length}`);

    return (
        <Box component="article" sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: hasPhotos ? 'minmax(0, 5fr) minmax(0, 7fr)' : '1fr' },
            bgcolor: '#fff',
            border: `1px solid ${brand.line}`,
            borderRadius: '22px',
            overflow: 'hidden',
            transition: 'box-shadow 0.25s ease, border-color 0.25s ease',
            '&:hover': { borderColor: alpha(brand.royal, 0.25), boxShadow: `0 18px 40px ${alpha(brand.ink, 0.08)}` }
        }}>
            {hasPhotos && (
                <Box
                    component="button"
                    type="button"
                    onClick={() => onImageClick?.(photos, 0)}
                    aria-label={openLabel(0)}
                    sx={{
                        position: 'relative', display: 'block', width: '100%', border: 0, p: 0, cursor: 'zoom-in',
                        minHeight: { xs: 220, sm: 280, md: '100%' }, bgcolor: brand.paper, overflow: 'hidden',
                        '&:hover img, &:focus-visible img': { transform: 'scale(1.04)' }
                    }}
                >
                    <Image src={photos[0]} alt="" fill sizes="(max-width: 900px) 100vw, 40vw"
                           style={{ objectFit: 'cover', transition: 'transform 0.6s ease' }} />
                    {photos.length > 1 && (
                        <Box sx={{
                            position: 'absolute', right: 12, bottom: 12, display: 'flex', alignItems: 'center', gap: 0.5,
                            px: 1.25, py: 0.5, borderRadius: 999, bgcolor: alpha(brand.ink, 0.75), color: '#fff', fontSize: 13, fontWeight: 600
                        }}>
                            <PhotoLibraryRounded sx={{ fontSize: 16 }} /> {photos.length}
                        </Box>
                    )}
                </Box>
            )}

            <Box sx={{ p: { xs: 3, sm: 4, md: 5 }, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                {item.date && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: 'text.secondary', fontSize: 14, fontWeight: 500, mb: 1.5 }}>
                        <CalendarMonthRounded sx={{ fontSize: 18, color: brand.sun }} />
                        <time>{item.date}</time>
                    </Box>
                )}

                <Typography variant="h3" component="h2" sx={{ color: brand.ink, mb: 1.5, fontSize: { xs: 22, md: 26 } }}>
                    {title}
                </Typography>

                <RichText
                    html={text}
                    clamp={isExpanded ? undefined : 3}
                    sx={{ fontSize: { xs: 16, md: 17 }, color: brand.muted, lineHeight: 1.65, mb: 3 }}
                />

                {thumbs.length > 0 && (
                    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))', gap: 1, mb: 3 }}>
                        {thumbs.map((img, i) => (
                            <Box key={img + i} component="button" type="button" onClick={() => onImageClick?.(photos, i + 1)} aria-label={openLabel(i + 1)}
                                 sx={{ position: 'relative', aspectRatio: '1', border: 0, p: 0, borderRadius: '12px', overflow: 'hidden', cursor: 'zoom-in', bgcolor: brand.paper }}>
                                <Image src={img} alt="" fill sizes="120px" style={{ objectFit: 'cover' }} />
                            </Box>
                        ))}
                    </Box>
                )}

                <Box sx={{ mt: 'auto' }}>
                    <Button
                        onClick={() => onReadMore?.(item.id)}
                        variant={isExpanded ? 'outlined' : 'contained'}
                        color={isExpanded ? 'primary' : 'secondary'}
                        aria-expanded={isExpanded}
                        endIcon={<ExpandMoreRounded sx={{ transform: isExpanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />}
                    >
                        {isExpanded ? (t?.('collapse') || 'Згорнути') : (t?.('readMore') || 'Читати далі')}
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}
