'use client';
import { useState, useEffect } from 'react';
import { Box, Typography, CircularProgress, Container, TextField, InputAdornment, Pagination, Stack, IconButton } from '@mui/material'; 
import CloseIcon from '@mui/icons-material/Close'; 
import SearchIcon from '@mui/icons-material/Search';
// NEW IMPORTS FOR ARROWS
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import Image from '@/components/shared/SafeImage';
import { useTranslation } from '@/contexts/TranslationProvider';
import UndefinedNewsCard from "@/components/shared/UndefinedNewsCard.jsx";
import PageHeader from "@/components/shared/PageHeader";
import { scrollToList } from "@/utils/scroll";
import EmptyState from "@/components/shared/EmptyState";

export default function UnifiedNewsLayout({
                                              translationKey,
                                              data = [],
                                              isLoading = false,
                                              totalCount = 0,
                                              onParamsChange,
                                              heroOff = false,
                                          }) {
    const { t, locale } = useTranslation(translationKey);
    const [searchQuery, setSearchQuery] = useState("");
    const [page, setPage] = useState(1);
    const [expandedItem, setExpandedItem] = useState(null);

    // Gallery State
    const [galleryState, setGalleryState] = useState({
        isOpen: false,
        photos: [],
        currentIndex: 0
    });

    const itemsPerPage = 5;
    const count = Math.ceil(totalCount / itemsPerPage);

    const handlePageChange = (event, value) => {
        setPage(value);
        scrollToList();
    };

    useEffect(() => {
        const handler = setTimeout(() => {
            onParamsChange({ search: searchQuery, page: page });
        }, 500);
        return () => clearTimeout(handler);
    }, [searchQuery, page, onParamsChange]);

    // --- Gallery Handlers ---
    const handleOpenGallery = (photos, index) => {
        setGalleryState({
            isOpen: true,
            photos: photos,
            currentIndex: index
        });
    };

    const handleCloseGallery = () => {
        setGalleryState(prev => ({ ...prev, isOpen: false }));
    };

    // --- NEW: Next / Prev Handlers ---
    const handlePrevPhoto = (e) => {
        e.stopPropagation(); // Prevents modal from closing
        setGalleryState(prev => ({
            ...prev,
            currentIndex: prev.currentIndex === 0 ? prev.photos.length - 1 : prev.currentIndex - 1
        }));
    };

    const handleNextPhoto = (e) => {
        e.stopPropagation(); // Prevents modal from closing
        setGalleryState(prev => ({
            ...prev,
            currentIndex: (prev.currentIndex + 1) % prev.photos.length
        }));
    };

    // Add Keyboard navigation (Optional, but great for UX)
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!galleryState.isOpen) return;
            if (e.key === 'ArrowLeft') handlePrevPhoto(e);
            if (e.key === 'ArrowRight') handleNextPhoto(e);
            if (e.key === 'Escape') handleCloseGallery();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [galleryState.isOpen, galleryState.photos]);


    const search = (
        <TextField
            fullWidth
            placeholder={t('searchPlaceholder') || "Пошук..."}
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
            slotProps={{
                input: { startAdornment: <InputAdornment position="start"><SearchIcon color="primary" /></InputAdornment> },
                htmlInput: { 'aria-label': t('searchPlaceholder') || "Пошук" }
            }}
            sx={{ maxWidth: 640 }}
        />
    );

    return (
        <Box sx={{ minHeight: '100vh', pb: 10 }}>
            {!heroOff && <PageHeader title={t('pageTitle')}>{search}</PageHeader>}

            <Container maxWidth="lg" sx={{ pt: { xs: 4, md: 6 } }}>
                {heroOff && <Box sx={{ mb: 5 }}>{search}</Box>}

                {isLoading ? (
                    <Box sx={{ minHeight: 400, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <CircularProgress size={60} thickness={4} sx={{ color: '#182BA1' }} />
                    </Box>
                ) : (
                    <>
                        <Stack spacing={3}>
                            {data.map(item => (
                                <UndefinedNewsCard
                                    key={item.id}
                                    t={t}
                                    item={item}
                                    locale={locale}
                                    isExpanded={expandedItem === item.id}
                                    onReadMore={(id) => setExpandedItem(expandedItem === id ? null : id)}
                                    onImageClick={handleOpenGallery} 
                                />
                            ))}
                        </Stack>

                        {data.length === 0 && !isLoading && (
                            <EmptyState
                                title={searchQuery
                                    ? (locale === 'en' ? `Nothing found for “${searchQuery}”` : `За запитом «${searchQuery}» нічого не знайдено`)
                                    : (locale === 'en' ? "No posts yet" : "Тут поки немає публікацій")}
                                hint={searchQuery
                                    ? (locale === 'en' ? "Try a shorter or different word." : "Спробуйте коротше або інше слово.")
                                    : (locale === 'en' ? "New posts will appear here as soon as they are published." : "Нові матеріали з'являться тут одразу після публікації.")}
                            />
                        )}

                        {count > 1 && (
                            <Box sx={{ mt: 8, display: 'flex', justifyContent: 'center' }}>
                                <Pagination
                                    count={count}
                                    page={page}
                                    onChange={handlePageChange}
                                    color="primary"
                                    size="large"
                                    sx={{ '& .MuiPaginationItem-root': { fontWeight: 700 } }}
                                />
                            </Box>
                        )}
                    </>
                )}
            </Container>

            {/* --- UPDATED: Modal with Navigation Arrows --- */}
            {galleryState.isOpen && galleryState.photos.length > 0 && (
                <Box onClick={handleCloseGallery} sx={{
                    position: 'fixed', inset: 0, bgcolor: 'rgba(0,0,0,0.92)',
                    zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2
                }}>
                    
                    {/* Close Button */}
                    <IconButton onClick={handleCloseGallery} sx={{ position: 'absolute', top: 20, right: 20, color: '#fff', zIndex: 10 }}>
                        <CloseIcon fontSize="large" />
                    </IconButton>

                    {/* Previous Button (Only show if there's more than 1 photo) */}
                    {galleryState.photos.length > 1 && (
                        <IconButton onClick={handlePrevPhoto} sx={{ 
                            position: 'absolute', left: { xs: 10, md: 40 }, color: '#fff', zIndex: 10, 
                            bgcolor: 'rgba(255,255,255,0.1)', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } 
                        }}>
                            <ArrowBackIosNewIcon fontSize="large" />
                        </IconButton>
                    )}

                    {/* Image Container */}
                    <Box onClick={(e) => e.stopPropagation()} sx={{ position: 'relative', width: '90%', maxWidth: 1200, height: '85vh' }}>
                        <Image src={galleryState.photos[galleryState.currentIndex]} alt={`Expanded View ${galleryState.currentIndex + 1}`} fill style={{ objectFit: 'contain' }} />
                        
                        {/* Optional: Show Image Counter (e.g., 1 / 4) */}
                        {galleryState.photos.length > 1 && (
                             <Typography sx={{ position: 'absolute', bottom: -30, left: '50%', transform: 'translateX(-50%)', color: '#fff', fontWeight: 600 }}>
                                 {galleryState.currentIndex + 1} / {galleryState.photos.length}
                             </Typography>
                        )}
                    </Box>

                    {/* Next Button (Only show if there's more than 1 photo) */}
                    {galleryState.photos.length > 1 && (
                        <IconButton onClick={handleNextPhoto} sx={{ 
                            position: 'absolute', right: { xs: 10, md: 40 }, color: '#fff', zIndex: 10, 
                            bgcolor: 'rgba(255,255,255,0.1)', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } 
                        }}>
                            <ArrowForwardIosIcon fontSize="large" />
                        </IconButton>
                    )}
                </Box>
            )}

        </Box>
    );
}
