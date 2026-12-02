'use client';
import { Box, Typography, alpha, Button } from "@mui/material";
import Image from '@/components/shared/SafeImage';
import PhotoLibraryRounded from '@mui/icons-material/PhotoLibraryRounded';
import RichText from "@/components/shared/RichText";
import { brand } from "@/theme";

const getLocContent = (item, field, locale) => {
    if (!item) return '';
    const valEn = item[`${field}En`];
    const valUk = item[`${field}Uk`];
    return locale === 'en' ? (valEn || valUk) : valUk;
};

// Long-form history reads best as dark text on a light card; `variant` kept for callers, no longer changes colours.
export default function UniversalHistorySection({ mainTitle, dataItems, locale, t, onImageClick }) {
    if (!dataItems || dataItems.length === 0) return null;
    const norm = (s) => (s || '').trim().toLowerCase();

    return (
        <Box component="section" sx={{
            mb: { xs: 4, md: 6 }, bgcolor: '#fff', border: `1px solid ${brand.line}`,
            borderRadius: { xs: '20px', md: '28px' }, p: { xs: 3, sm: 5, md: 7 },
        }}>
            {mainTitle && (
                <Typography variant="h2" sx={{ color: brand.ink, mb: { xs: 3, md: 5 } }}>{mainTitle}</Typography>
            )}

            {dataItems.map((item, i) => {
                const itemTitle = getLocContent(item, 'title', locale);
                const rawHtml = getLocContent(item, 'text', locale);
                const photos = (item.photoGallery || []).filter(Boolean);
                const hasPhotos = photos.length > 0;
                const last = i === dataItems.length - 1;
                // the CMS often repeats the section title as the item title: don't print it twice
                const showTitle = itemTitle && norm(itemTitle) !== norm(mainTitle);

                return (
                    <Box key={item.id || i} sx={{
                        display: 'grid', gap: { xs: 3, md: 6 }, alignItems: 'start',
                        gridTemplateColumns: { xs: '1fr', md: hasPhotos ? '5fr 7fr' : '1fr' },
                        ...(!last && { mb: { xs: 5, md: 7 }, pb: { xs: 5, md: 7 }, borderBottom: `1px solid ${brand.line}` }),
                    }}>
                        {hasPhotos && (
                            <Box>
                                <Box component="button" type="button" onClick={() => onImageClick(photos, 0)}
                                     aria-label={`${t("viewMore")}: ${itemTitle || mainTitle || ''}`}
                                     sx={{
                                         position: 'relative', display: 'block', width: '100%', aspectRatio: '4/3', p: 0, border: 0,
                                         borderRadius: '18px', overflow: 'hidden', cursor: 'zoom-in', bgcolor: brand.paper,
                                         '&:hover img, &:focus-visible img': { transform: 'scale(1.04)' },
                                     }}>
                                    <Image src={photos[0]} alt="" fill sizes="(max-width: 900px) 100vw, 40vw"
                                           style={{ objectFit: 'cover', transition: 'transform 0.6s ease' }} />
                                </Box>
                                {photos.length > 1 && (
                                    <Button onClick={() => onImageClick(photos, 0)} startIcon={<PhotoLibraryRounded />}
                                            sx={{ mt: 1.5, color: brand.royal }}>
                                        {t("viewAllPhotos")} ({photos.length})
                                    </Button>
                                )}
                            </Box>
                        )}

                        <Box sx={{ minWidth: 0 }}>
                            {showTitle && (
                                <Typography variant="h4" component="h3" sx={{ color: brand.ink, mb: 2 }}>{itemTitle}</Typography>
                            )}
                            <RichText html={rawHtml} sx={{
                                fontSize: { xs: 16, md: 17.5 }, lineHeight: 1.75, color: alpha(brand.text, 0.88), maxWidth: '72ch',
                                '& p + p': { mt: 2 },
                            }} />
                        </Box>
                    </Box>
                );
            })}
        </Box>
    );
}
