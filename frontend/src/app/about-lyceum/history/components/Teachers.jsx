'use client';
import { Box, Typography, Grid, alpha } from '@mui/material';
import Image from '@/components/shared/SafeImage';
import logo from "@/assets/photos/icons/logo_without_background.webp";
import RichText from "@/components/shared/RichText";

export default function Teachers({ items, locale, t }) {
    if (!items?.length) return null;

    return (
        <Box sx={{ mb: 5 }}>
            <Box sx={{ background: '#0c1865', borderRadius: { xs: 5, md: 8 }, p: { xs: 2, sm: 4, md: 8 } }}>
                <Typography variant="h2" sx={{ ...titleSx, textAlign: 'center', mb: 8 }}>
                    {t('teachersTitle')}
                </Typography>

                {items.sort((a, b) => a.order - b.order).map((teacher) => {
                    const isEn = locale === 'en';
                    const description = isEn ? (teacher.descriptionEn || teacher.descriptionUk) : teacher.descriptionUk;

                    return (
                        <Box key={teacher.id} sx={teacherBoxSx}>
                            <Grid container spacing={4} alignItems="center">
                                <Grid size={{xs: 12, md: 4}} >
                                    <Box sx={{ position: 'relative', height: 400, borderRadius: 4, overflow: 'hidden' }}>
                                        <Image src={teacher.photo || logo} alt="" fill style={{ objectFit: teacher.photo ? 'cover' : 'contain', padding: teacher.photo ? 0 : 48 }} />
                                    </Box>
                                </Grid>
                                <Grid size={{xs: 12, md: 8}}>
                                    <Typography variant="h4" sx={{ color: '#f97316', fontWeight: 800, mb: 1 }}>
                                        {isEn ? (teacher.fullNameEn || teacher.fullNameUk) : teacher.fullNameUk}
                                    </Typography>
                                    <Typography sx={{ color: alpha('#fff', 0.5), fontWeight: 700, mb: 3, textTransform: 'uppercase', fontSize: 13 }}>
                                        {isEn ? (teacher.specializationEn || teacher.specializationUk) : teacher.specializationUk}
                                    </Typography>

                                    <RichText html={description} sx={paragraphSx} />
                                </Grid>
                            </Grid>
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );
}

const teacherBoxSx = {
    mb: 6, p: { xs: 2, sm: 4 }, background: alpha('#fff', 0.03),
    borderRadius: 6, border: `1px solid ${alpha('#fff', 0.05)}`
};

const titleSx = { fontFamily: "var(--font-main)", fontSize: { xs: 28, md: 42 }, fontWeight: 800, color: '#fff' };
const paragraphSx = { fontSize: { xs: 15, md: 17 }, lineHeight: 1.7, color: alpha('#fff', 0.8), textAlign: 'justify' };
