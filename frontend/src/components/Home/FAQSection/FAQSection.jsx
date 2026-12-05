'use client';

import { useState } from 'react';
import { Box, Container, Accordion, AccordionSummary, AccordionDetails, Typography, Skeleton, Button, alpha } from '@mui/material';
import AddRounded from '@mui/icons-material/AddRounded';
import MailRounded from '@mui/icons-material/MailRounded';
import { brand } from '@/theme';

const FAQSection = ({ options = [], title, t, email = 'schoolsuncity@ukr.net' }) => {
    const [open, setOpen] = useState(null);

    return (
        <Box component="section" id="faq-section" aria-labelledby="faq-title" sx={{ py: { xs: 8, md: 12 } }}>
            <Container maxWidth="lg">
                <Box sx={{ display: 'grid', gap: { xs: 4, md: 8 }, gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' }, alignItems: 'start' }}>
                    <Box sx={{ position: { md: 'sticky' }, top: { md: 110 } }}>
                        <Typography id="faq-title" variant="h2" sx={{ color: brand.ink, mb: 1.5 }}>{title}</Typography>
                        <Typography sx={{ color: 'text.secondary', fontSize: { xs: 16, md: 18 }, mb: 3, maxWidth: 420 }}>{t('faqLead')}</Typography>

                        <Box sx={{ p: 3, borderRadius: '20px', bgcolor: brand.ink, color: '#fff', maxWidth: 420 }}>
                            <Typography sx={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, mb: 1.5 }}>{t('faqMissing')}</Typography>
                            <Button href={`mailto:${email}`} variant="contained" color="secondary" startIcon={<MailRounded />}>
                                {t('faqWrite')}
                            </Button>
                        </Box>
                    </Box>

                    <Box sx={{ display: 'grid', gap: 1.5 }}>
                        {options.length > 0 ? options.map((item) => (
                            <Accordion
                                key={item.id}
                                disableGutters
                                expanded={open === item.id}
                                onChange={(_, isOpen) => setOpen(isOpen ? item.id : null)}
                                sx={{
                                    borderRadius: '18px !important', bgcolor: '#fff', overflow: 'hidden',
                                    transition: 'border-color 0.2s, box-shadow 0.2s',
                                    '&:hover': { borderColor: alpha(brand.royal, 0.3) },
                                    '&.Mui-expanded': { boxShadow: `0 16px 36px ${alpha(brand.ink, 0.08)}` },
                                }}
                            >
                                <AccordionSummary
                                    expandIcon={<AddRounded sx={{ color: brand.ink }} />}
                                    sx={{
                                        px: { xs: 2.5, md: 3 }, py: 1, minHeight: 68,
                                        '& .MuiAccordionSummary-expandIconWrapper': {
                                            width: 34, height: 34, borderRadius: '50%', bgcolor: brand.paper, display: 'grid', placeItems: 'center',
                                            transition: 'transform 0.25s, background 0.25s',
                                        },
                                        '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': { transform: 'rotate(45deg)', bgcolor: brand.sun },
                                    }}
                                >
                                    <Typography sx={{ fontWeight: 600, fontSize: { xs: 16, md: 17 }, color: brand.ink, pr: 2 }}>{item.label}</Typography>
                                </AccordionSummary>
                                <AccordionDetails sx={{ px: { xs: 2.5, md: 3 }, pb: 3, pt: 0 }}>
                                    <Typography sx={{ color: 'text.secondary', whiteSpace: 'pre-line', maxWidth: '65ch' }}>{item.text}</Typography>
                                </AccordionDetails>
                            </Accordion>
                        )) : [0, 1, 2, 3, 4].map((i) => (
                            <Skeleton key={i} variant="rounded" height={68} sx={{ borderRadius: '18px' }} />
                        ))}
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default FAQSection;
