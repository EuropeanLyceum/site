'use client';
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from '@/components/shared/SafeImage';
import { usePathname } from "next/navigation";
import {
  AppBar, Toolbar, Container, Box,
  IconButton, Drawer, List, ListItem, ListItemButton,
  ListItemText, Collapse, alpha
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import OpenInNewRounded from "@mui/icons-material/OpenInNewRounded";

import headerLogo from "../../assets/photos/icons/header_lyceum_logo.webp";
import ukrIcon from "../../assets/photos/icons/ukr_lang_change.webp";
import engIcon from "../../assets/photos/icons/eng_lang_change.webp";
import { useTranslation } from "@/contexts/TranslationProvider";
import { brand } from "@/theme";
import { getNav, getSitePages } from "./nav";

// Nav links don't prefetch: ~40 links prefetched at once tripped nginx rate limiting (503s)
export const HEADER_H = { xs: 64, lg: 76 };
// CSS (not JS) breakpoints so server HTML already has the right layout — no desktop-menu flash on phones.
// Burger below 1280px; the brand name only fits next to the full menu from 1500px.
const MQ_MOBILE = '@media (max-width:1279.98px)';
const MQ_DESKTOP_NARROW = '@media (min-width:1280px) and (max-width:1499.98px)';

const Header = () => {
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState({});

  const { t, locale, changeLanguage } = useTranslation("header");
  const { t: tHome } = useTranslation("home");
  const pathname = usePathname();
  const isActive = (item) => item.href
      ? pathname?.startsWith(item.href)
      : item.sub?.some(s => !s.external && pathname?.startsWith(s.href));

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsHeaderHidden(true);
      } else if (currentScrollY < lastScrollY) {
        setIsHeaderHidden(false);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const toggleMobileSubmenu = (key) => {
    setOpenMobileSubmenu(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const navStructure = getNav(t);
  const isEn = locale === 'en';
  const brandName = isEn ? 'European Lyceum' : 'Ліцей «Європейський»';
  const pageLabel = getSitePages(t, tHome).find((p) => p.href === pathname?.replace(/\/$/, ''))?.label;
  const siteName = isEn ? 'Academic European Lyceum, Lubny' : 'Академічний ліцей «Європейський» ЛМР';
  const brandSub = isEn ? 'Lubny, Ukraine' : 'м. Лубни, Полтавщина';

  return (
      <>
        {/* React hoists it to <head>: a distinct tab title per page, in the chosen language (layout.js sets none) */}
        <title>{pageLabel ? `${pageLabel} | ${siteName}` : siteName}</title>
        <AppBar
            position="fixed"
            elevation={0}
            sx={{
              background: alpha(brand.ink, 0.97),
              backdropFilter: 'saturate(1.4) blur(10px)',
              borderBottom: `1px solid ${alpha('#fff', 0.08)}`,
              boxShadow: lastScrollY > 8 ? `0 8px 30px ${alpha(brand.ink, 0.25)}` : 'none',
              transition: 'transform 0.35s ease, box-shadow 0.3s ease',
              transform: isHeaderHidden ? 'translateY(-100%)' : 'translateY(0)',
              height: HEADER_H,
              justifyContent: 'center',
              zIndex: 1201
            }}
        >
          <Container maxWidth="xl">
            <Toolbar disableGutters sx={{ justifyContent: 'space-between', gap: 2 }}>

              {/* Логотип + назва */}
              <Box
                  component={Link}
                  href="/"
                  aria-label={brandName}
                  sx={{ display: 'flex', alignItems: 'center', gap: 1.5, textDecoration: 'none', color: '#fff', flexShrink: 0 }}
              >
                <Box sx={{ width: { xs: 40, lg: 46 }, height: { xs: 40, lg: 46 }, position: 'relative', borderRadius: '12px', overflow: 'hidden', bgcolor: '#fff' }}>
                  <Image src={headerLogo} alt="" fill sizes="46px" style={{ objectFit: 'contain' }} priority />
                </Box>
                <Box sx={{ display: { xs: 'none', sm: 'block' }, [MQ_DESKTOP_NARROW]: { display: 'none' }, lineHeight: 1.1 }}>
                  <Box sx={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: { sm: 16, xl: 17 }, letterSpacing: '-0.01em' }}>{brandName}</Box>
                  <Box sx={{ fontSize: 12.5, color: alpha('#fff', 0.65), mt: 0.4 }}>{brandSub}</Box>
                </Box>
              </Box>

              {/* Desktop Навігація */}
                  <Box component="nav" aria-label={isEn ? 'Main' : 'Головне меню'} sx={{ display: 'flex', [MQ_MOBILE]: { display: 'none' }, gap: 0.25, alignItems: 'center' }}>
                    {navStructure.map((item, idx) => {
                      const active = isActive(item);
                      return (
                        <Box
                            key={idx}
                            sx={{
                              position: 'relative',
                              // focus-within: dropdown also opens from keyboard (Tab) and on tap
                              '&:hover .dropdown-box, &:focus-within .dropdown-box': { visibility: 'visible', opacity: 1, transform: 'translateY(0)' },
                              '&:hover .chev, &:focus-within .chev': { transform: 'rotate(180deg)' }
                            }}
                        >
                          <Box
                              component={item.href ? Link : 'button'}
                              prefetch={item.href ? false : undefined}
                              href={item.href}
                              type={item.href ? undefined : 'button'}
                              aria-haspopup={item.sub ? 'true' : undefined}
                              aria-current={item.href && active ? 'page' : undefined}
                              sx={{
                                display: 'flex', alignItems: 'center', gap: 0.25,
                                color: active ? '#fff' : alpha('#fff', 0.8),
                                background: active ? alpha('#fff', 0.1) : 'none',
                                border: 0,
                                font: 'inherit',
                                textDecoration: 'none',
                                fontSize: 14,
                                fontWeight: active ? 700 : 500,
                                cursor: 'pointer',
                                px: 1.1, py: 1,
                                // laptops (1280-1499, incl. Windows scrollbar): tighter items so the menu never overflows
                                [MQ_DESKTOP_NARROW]: { px: 0.75, fontSize: 13.5 },
                                borderRadius: 999,
                                whiteSpace: 'nowrap',
                                transition: 'background 0.2s, color 0.2s',
                                position: 'relative',
                                '&:hover': { color: '#fff', background: alpha('#fff', 0.08) },
                                '&::after': active ? {
                                  content: '""', position: 'absolute', left: '50%', bottom: -7, width: 6, height: 6,
                                  borderRadius: '50%', background: brand.sun, transform: 'translateX(-50%)'
                                } : {}
                              }}
                          >
                            {item.title}
                            {item.sub && <ExpandMore className="chev" sx={{ fontSize: 18, opacity: 0.7, transition: 'transform 0.2s' }} />}
                          </Box>

                          {item.sub && (
                              <Box
                                  className="dropdown-box"
                                  sx={{
                                    visibility: 'hidden',
                                    opacity: 0,
                                    transform: 'translateY(6px)',
                                    position: 'absolute',
                                    top: 'calc(100% + 12px)',
                                    ...(idx >= navStructure.length - 2 ? { right: 0 } : { left: 0 }),
                                    background: '#fff',
                                    minWidth: 280,
                                    borderRadius: '16px',
                                    border: `1px solid ${brand.line}`,
                                    boxShadow: `0 24px 48px ${alpha(brand.ink, 0.18)}`,
                                    p: 1,
                                    zIndex: 100,
                                    transition: 'opacity 0.18s ease, transform 0.18s ease, visibility 0.18s',
                                    // Невидимий "місток", щоб мишка не втрачала фокус при переході
                                    '&::before': { content: '""', position: 'absolute', top: -14, left: 0, right: 0, height: 14 }
                                  }}
                              >
                                {item.sub.map((subItem, sIdx) => {
                                  const subActive = !subItem.external && pathname?.startsWith(subItem.href);
                                  return (
                                    <Box
                                        key={sIdx}
                                        component={Link}
                                        prefetch={false}
                                        href={subItem.href}
                                        target={subItem.external ? "_blank" : undefined}
                                        rel={subItem.external ? "noopener noreferrer" : undefined}
                                        aria-current={subActive ? 'page' : undefined}
                                        sx={{
                                          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2,
                                          px: 1.75, py: 1.1,
                                          borderRadius: '10px',
                                          color: brand.text,
                                          textDecoration: 'none',
                                          fontSize: 14.5,
                                          fontWeight: subActive ? 700 : 500,
                                          whiteSpace: 'nowrap',
                                          transition: 'background 0.15s, color 0.15s',
                                          '&:hover, &:focus-visible': { background: brand.paper, color: brand.royal },
                                          '&[aria-current="page"]': { color: brand.sun, background: alpha(brand.sun, 0.08) }
                                        }}
                                    >
                                      {subItem.label}
                                      {subItem.external && <OpenInNewRounded sx={{ fontSize: 15, opacity: 0.5 }} />}
                                    </Box>
                                  );
                                })}
                              </Box>
                          )}
                        </Box>
                      );
                    })}
                  </Box>

              {/* Перемикач мови та бургер */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
                <Box
                    component="button"
                    type="button"
                    onClick={() => changeLanguage(locale === "uk" ? "en" : "uk")}
                    aria-label={locale === "uk" ? "Switch to English" : "Перейти на українську"}
                    sx={{
                      display: 'flex', alignItems: 'center', gap: 0.75,
                      height: 38, px: 1.5, [MQ_DESKTOP_NARROW]: { px: 1 },
                      borderRadius: 999,
                      border: `1px solid ${alpha('#fff', 0.22)}`,
                      background: 'transparent',
                      color: '#fff', font: 'inherit', fontSize: 13.5, fontWeight: 700, letterSpacing: '0.02em',
                      cursor: 'pointer',
                      transition: 'background 0.2s, border-color 0.2s',
                      '&:hover': { background: alpha('#fff', 0.08), borderColor: alpha('#fff', 0.45) }
                    }}
                >
                  <Box sx={{ position: 'relative', width: 20, height: 20 }}>
                    <Image src={locale === "uk" ? engIcon : ukrIcon} alt="" fill sizes="20px" style={{ objectFit: 'contain' }} />
                  </Box>
                  {locale === "uk" ? "EN" : "UA"}
                </Box>

                <IconButton
                    onClick={handleDrawerToggle}
                    aria-label={locale === "uk" ? "Відкрити меню" : "Open menu"}
                    aria-expanded={mobileOpen}
                    sx={{ display: 'none', [MQ_MOBILE]: { display: 'inline-flex' }, color: '#fff', border: `1px solid ${alpha('#fff', 0.22)}`, width: 42, height: 42 }}
                >
                  <MenuIcon />
                </IconButton>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>

        {/* Мобільне меню (Drawer) */}
        <Drawer
            anchor="right"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            slotProps={{ paper: { sx: { width: '88%', maxWidth: 380, background: brand.ink, color: '#fff' } } }}
        >
          <Box sx={{ px: 2.5, py: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${alpha('#fff', 0.08)}` }}>
            <Box sx={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 17 }}>{brandName}</Box>
            <IconButton onClick={handleDrawerToggle} aria-label={locale === "uk" ? "Закрити меню" : "Close menu"} sx={{ color: '#fff' }}>
              <CloseIcon />
            </IconButton>
          </Box>

          <List component="nav" sx={{ pt: 1, px: 1.5 }}>
            {navStructure.map((item, idx) => {
              const active = isActive(item);
              return (
                <Box key={idx}>
                  <ListItem disablePadding>
                    <ListItemButton
                        component={item.href ? Link : 'div'}
                        prefetch={item.href ? false : undefined}
                        href={item.href}
                        onClick={item.sub ? () => toggleMobileSubmenu(idx) : handleDrawerToggle}
                        sx={{ borderRadius: '12px', py: 1.4, ...(active && { background: alpha('#fff', 0.08) }) }}
                    >
                      <ListItemText
                          primary={item.title}
                          slotProps={{ primary: { sx: { fontSize: 16, fontWeight: active ? 700 : 600 } } }}
                      />
                      {item.sub && (openMobileSubmenu[idx] ? <ExpandLess /> : <ExpandMore />)}
                    </ListItemButton>
                  </ListItem>

                  {item.sub && (
                      <Collapse in={openMobileSubmenu[idx]} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding sx={{ ml: 2, pl: 1, borderLeft: `2px solid ${alpha('#fff', 0.12)}`, mb: 1 }}>
                          {item.sub.map((subItem, sIdx) => (
                              <ListItemButton
                                  key={sIdx}
                                  component={Link}
                                  prefetch={false}
                                  href={subItem.href}
                                  target={subItem.external ? "_blank" : undefined}
                                  rel={subItem.external ? "noopener noreferrer" : undefined}
                                  onClick={handleDrawerToggle}
                                  selected={!subItem.external && pathname?.startsWith(subItem.href)}
                                  sx={{ borderRadius: '10px', py: 0.9, '&.Mui-selected': { bgcolor: alpha(brand.sun, 0.18), color: '#fff' } }}
                              >
                                <ListItemText
                                    primary={subItem.label}
                                    slotProps={{ primary: { sx: { fontSize: 14.5, opacity: 0.9 } } }}
                                />
                                {subItem.external && <OpenInNewRounded sx={{ fontSize: 15, opacity: 0.5 }} />}
                              </ListItemButton>
                          ))}
                        </List>
                      </Collapse>
                  )}
                </Box>
              );
            })}
          </List>
        </Drawer>
        {/* Spacer щоб контент не заїжджав під хедер */}
        <Box sx={{ height: HEADER_H }} />
      </>
  );
};

export default Header;
