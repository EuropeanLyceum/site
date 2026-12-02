'use client';
import { Box, Typography, Container, alpha } from "@mui/material";
import { useEffect, useMemo, useRef, useState } from "react";
import { animateNumber } from "./useAnimatedCounters";
import { brand } from "@/theme";

export default function Statistics({ t, stats }) {
    const ref = useRef(null);
    const started = useRef(false);

    // Hide zero metrics: "0+ winners" reads as a negative, not a fact worth showing
    const items = useMemo(() => (stats ? [
        { value: stats.studentsCountReal, label: t("studentsCount") },
        { value: stats.teachersCount, label: t("teachersCount") },
        { value: stats.flexParticipantsCount, label: t("flexWinners") },
        { value: stats.topScorersCount, label: t("examResults") },
    ] : []).filter((i) => Number(i.value) > 0), [stats, t]);

    const [shown, setShown] = useState([]);

    useEffect(() => {
        if (!items.length || started.current || !ref.current) return;
        const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        const run = () => {
            started.current = true;
            if (reduce) { setShown(items.map((i) => i.value)); return; }
            items.forEach((it, idx) => animateNumber(0, it.value, 1400, (v) =>
                setShown((prev) => { const n = [...prev]; n[idx] = v; return n; })));
        };
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { run(); io.disconnect(); } }, { threshold: 0.3 });
        io.observe(ref.current);
        return () => io.disconnect();
    }, [items]);

    if (stats && !items.length) return null;

    return (
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2, mt: { xs: -6, md: -9 } }}>
            <Box
                ref={ref}
                component="section"
                aria-label={t("statsTitle")}
                sx={{
                    bgcolor: "#fff",
                    borderRadius: "24px",
                    border: `1px solid ${brand.line}`,
                    boxShadow: `0 30px 60px ${alpha(brand.ink, 0.12)}`,
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr 1fr", md: `repeat(${Math.max(items.length, 1)}, 1fr)` },
                    minHeight: { xs: 160, md: 150 },
                }}
            >
                {(items.length ? items : [0, 1, 2, 3]).map((it, i) => (
                    <Box key={i} sx={{
                        p: { xs: 2.5, md: 4 },
                        borderLeft: { md: i ? `1px solid ${brand.line}` : 0 },
                        borderTop: { xs: i > 1 ? `1px solid ${brand.line}` : 0, md: 0 },
                        borderRight: { xs: i % 2 === 0 ? `1px solid ${brand.line}` : 0, md: 0 },
                    }}>
                        <Typography component="p" sx={{
                            fontFamily: "var(--font-display)", fontWeight: 800, color: brand.ink,
                            fontSize: { xs: 34, md: 46 }, lineHeight: 1, mb: 1, fontVariantNumeric: "tabular-nums",
                        }}>
                            {it.label ? (shown[i] ?? 0) : "–"}
                            {it.label && <Box component="span" sx={{ color: brand.sun }}>+</Box>}
                        </Typography>
                        <Typography sx={{ color: "text.secondary", fontSize: { xs: 14, md: 15 }, lineHeight: 1.45, maxWidth: 220 }}>
                            {it.label || " "}
                        </Typography>
                    </Box>
                ))}
            </Box>
        </Container>
    );
}
