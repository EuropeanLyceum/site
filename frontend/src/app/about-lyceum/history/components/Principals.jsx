'use client';
import { Box, Grid, Typography, Card, CardContent, alpha } from '@mui/material';
import Image from '@/components/shared/SafeImage';
import logo from "@/assets/photos/icons/logo_without_background.webp";
import RichText from "@/components/shared/RichText";

export default function Principals({ items, locale, t }) {
    if (!items?.length) return null;

    return (
        <Box component="section" sx={{ mb: 10 }}>
            <Box sx={{ background: 'linear-gradient(165deg, #0c1865 0%, #2539b8 100%)', borderRadius: { xs: 5, md: 8 }, p: { xs: 2, sm: 4, md: 8 } }}>
                <Typography variant="h2" align="center" sx={{ ...titleSx, mb: 6 }}>
                    {t('leadersTitle')}
                </Typography>

                <Grid container spacing={3}>
                    {[...items].sort((a, b) => a.order - b.order).map((person) => {
                        const isEn = locale === 'en';
                        const description = isEn ? (person.descriptionEn || person.descriptionUk) : person.descriptionUk;

                        return (
                            <Grid key={person.id} size={{xs:12, sm:6, md: 4}}>
                                <Card sx={cardSx}>
                                    <Box sx={{ position: 'relative', height: 350, borderRadius: 4, overflow: 'hidden', mb: 2 }}>
                                        <Image src={person.photo || logo} alt="" fill style={{ objectFit: person.photo ? 'cover' : 'contain', padding: person.photo ? 0 : 48 }} />
                                    </Box>
                                    <CardContent sx={{ textAlign: 'center', p: 1 }}>
                                        <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: 20, mb: 1 }}>
                                            {isEn ? (person.fullNameEn || person.fullNameUk) : person.fullNameUk}
                                        </Typography>
                                        <Typography sx={{ color: '#f97316', fontWeight: 700, fontSize: 14, mb: 1, textTransform: 'uppercase' }}>
                                            {isEn ? (person.positionEn || person.positionUk) : person.positionUk}
                                        </Typography>

                                        <RichText
                                            html={description}
                                            sx={{
                                                color: alpha('#fff', 0.6),
                                                fontSize: 14,
                                                lineHeight: 1.6,
                                                '& p': { textAlign: 'center' }, // Центруємо абзаци RichText
                                                '& ul': { display: 'inline-block', textAlign: 'left' }
                                            }}
                                        />
                                    </CardContent>
                                </Card>
                            </Grid>
                        );
                    })}
                </Grid>
            </Box>
        </Box>
    );
}

const titleSx = { fontFamily: "var(--font-main)", fontSize: { xs: 28, md: 42 }, fontWeight: 800, color: '#fff' };
const cardSx = {
    height: '100%', background: alpha('#fff', 0.05),
    backdropFilter: 'blur(10px)', borderRadius: 6,
    border: `1px solid ${alpha('#fff', 0.1)}`, p: 2,
    transition: '0.3s', '&:hover': { transform: 'translateY(-5px)', background: alpha('#fff', 0.1) }
};
