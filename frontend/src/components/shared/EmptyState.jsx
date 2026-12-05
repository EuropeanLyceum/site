import { Box, Typography } from "@mui/material";
import SearchOffRounded from "@mui/icons-material/SearchOffRounded";
import { brand } from "@/theme";

/** Friendly empty/zero-result block: says what happened and what to do next. */
export default function EmptyState({ title, hint }) {
    return (
        <Box sx={{ textAlign: "center", py: { xs: 8, md: 10 }, px: 2 }}>
            <Box aria-hidden sx={{ width: 64, height: 64, mx: "auto", mb: 2, borderRadius: "50%", display: "grid", placeItems: "center", bgcolor: "#fff", border: `1px solid ${brand.line}` }}>
                <SearchOffRounded sx={{ fontSize: 30, color: brand.royal }} />
            </Box>
            <Typography variant="h5" component="p" sx={{ color: "text.primary", mb: 1 }}>{title}</Typography>
            {hint && <Typography sx={{ color: "text.secondary", maxWidth: 420, mx: "auto" }}>{hint}</Typography>}
        </Box>
    );
}
