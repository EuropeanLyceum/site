import { Box, Typography } from "@mui/material";
import SunRise from "./SunRise";

/** Friendly empty/zero-result block: says what happened and what to do next. */
export default function EmptyState({ title, hint }) {
    return (
        <Box sx={{ textAlign: "center", py: { xs: 8, md: 10 }, px: 2 }}>
            <SunRise rays={14} rings={1} glow={false} style={{ width: 160, opacity: 0.85, marginBottom: 16 }} />
            <Typography variant="h5" component="p" sx={{ color: "text.primary", mb: 1 }}>{title}</Typography>
            {hint && <Typography sx={{ color: "text.secondary", maxWidth: 420, mx: "auto" }}>{hint}</Typography>}
        </Box>
    );
}
