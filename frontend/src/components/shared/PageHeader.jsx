'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Box, Container, Typography, alpha } from "@mui/material";
import ChevronRightRounded from "@mui/icons-material/ChevronRightRounded";
import { useTranslation } from "@/contexts/TranslationProvider";
import { getNav } from "@/components/Header/nav";
import { brand } from "@/theme";
import SunRise from "./SunRise";

/**
 * Shared top band for inner pages: breadcrumbs (from the site nav), title, optional lead and extras
 * (search field, filters) passed as children.
 */
export default function PageHeader({ title, lead, children }) {
    const pathname = usePathname() || "";
    const { t, locale } = useTranslation("header");
    const isEn = locale === "en";

    const clean = (h) => h.replace(/\/$/, "");
    const here = clean(pathname);
    const crumbs = [{ label: isEn ? "Home" : "Головна", href: "/" }];
    for (const item of getNav(t)) {
        if (item.href && clean(item.href) === here) { crumbs.push({ label: item.title }); break; }
        const sub = item.sub?.find((s) => !s.external && clean(s.href) === here);
        if (sub) { crumbs.push({ label: item.title }, { label: sub.label }); break; }
    }
    const heading = title || crumbs[crumbs.length - 1]?.label;

    return (
        <Box component="header" sx={{ position: "relative", overflow: "hidden", background: `linear-gradient(160deg, ${brand.ink} 0%, #142A8C 100%)`, color: "#fff" }}>
            <SunRise
                rays={22}
                style={{ position: "absolute", right: "-4%", bottom: -2, width: "min(560px, 75vw)", opacity: 0.9, pointerEvents: "none" }}
            />
            <Container maxWidth="lg" sx={{ position: "relative", pt: { xs: 4, md: 6 }, pb: { xs: 6, md: 9 } }}>
                {crumbs.length > 1 && (
                    <Box component="nav" aria-label={isEn ? "Breadcrumb" : "Навігаційний ланцюжок"} sx={{ mb: { xs: 2, md: 3 } }}>
                        <Box component="ol" sx={{ listStyle: "none", display: "flex", flexWrap: "wrap", alignItems: "center", gap: 0.5, fontSize: 14, color: alpha("#fff", 0.6) }}>
                            {crumbs.map((c, i) => (
                                <Box component="li" key={i} sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                                    {i > 0 && <ChevronRightRounded sx={{ fontSize: 16, opacity: 0.6 }} />}
                                    {c.href && i < crumbs.length - 1
                                        ? <Box component={Link} href={c.href} sx={{ color: "inherit", textDecoration: "none", "&:hover": { color: "#fff" } }}>{c.label}</Box>
                                        : <span aria-current={i === crumbs.length - 1 ? "page" : undefined} style={{ color: i === crumbs.length - 1 ? "#fff" : undefined }}>{c.label}</span>}
                                </Box>
                            ))}
                        </Box>
                    </Box>
                )}
                <Typography variant="h1" sx={{ color: "#fff", maxWidth: 820 }}>
                    {heading}
                </Typography>
                {lead && (
                    <Typography component="div" sx={{ mt: 2.5, maxWidth: "62ch", color: alpha("#fff", 0.78), fontSize: { xs: 16, md: 18 }, lineHeight: 1.65 }}>
                        {lead}
                    </Typography>
                )}
                {children && <Box sx={{ mt: { xs: 3, md: 4 }, maxWidth: 720 }}>{children}</Box>}
            </Container>
        </Box>
    );
}
