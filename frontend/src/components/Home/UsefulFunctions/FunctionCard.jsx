'use client';
import { Box, Typography } from "@mui/material";
import Image from '@/components/shared/SafeImage';
import Link from "next/link";
import ArrowOutwardRounded from "@mui/icons-material/ArrowOutwardRounded";
import { brand } from "@/theme";

export default function FunctionCard({ href, image, title, desc, external, big = false, sx }) {
    // Newspaper link loads async; until then render a non-interactive card
    const Wrapper = !href ? "div" : external ? "a" : Link;

    return (
        <Box
            component={Wrapper}
            href={href || undefined}
            {...(external && href ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            sx={{
                position: "relative",
                display: "block",
                minHeight: { xs: 220, md: big ? "100%" : 230 },
                borderRadius: "24px",
                overflow: "hidden",
                textDecoration: "none",
                isolation: "isolate",
                bgcolor: brand.ink,
                "&:hover .card-img, &:focus-visible .card-img": { transform: "scale(1.06)" },
                "&:hover .card-arrow, &:focus-visible .card-arrow": { transform: "rotate(45deg)", bgcolor: brand.sun, color: brand.ink },
                ...sx,
            }}
        >
            {image && (
                <Image
                    src={image}
                    alt=""
                    fill
                    sizes={big ? "(max-width: 900px) 100vw, 50vw" : "(max-width: 900px) 100vw, 25vw"}
                    className="card-img"
                    style={{ objectFit: "cover", transition: "transform 0.8s cubic-bezier(.2,.7,.2,1)", zIndex: -1 }}
                    priority={big}
                />
            )}
            <Box sx={{
                position: "absolute", inset: 0, zIndex: -1,
                background: `linear-gradient(to top, ${brand.ink} 0%, rgba(11,26,92,0.75) 35%, rgba(11,26,92,0.05) 75%)`,
            }} />

            <Box className="card-arrow" sx={{
                position: "absolute", top: 16, right: 16, width: 42, height: 42, borderRadius: "50%",
                display: "grid", placeItems: "center", bgcolor: "rgba(255,255,255,0.92)", color: brand.ink,
                transition: "transform 0.3s, background 0.3s, color 0.3s",
            }}>
                <ArrowOutwardRounded sx={{ fontSize: 22 }} />
            </Box>

            <Box sx={{ position: "absolute", left: 0, right: 0, bottom: 0, p: { xs: 2.5, md: big ? 4 : 3 } }}>
                <Typography variant={big ? "h3" : "h5"} component="h3" sx={{ color: "#fff", mb: desc ? 0.75 : 0 }}>
                    {title}
                </Typography>
                {desc && (
                    <Typography sx={{ color: "rgba(255,255,255,0.8)", fontSize: big ? 16 : 14.5, lineHeight: 1.5, maxWidth: 420 }}>
                        {desc}
                    </Typography>
                )}
            </Box>
        </Box>
    );
}
