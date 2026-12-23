'use client';
import { Box, Typography, Container } from "@mui/material";
import FunctionCard from "./FunctionCard";
import virtualImg from "@/assets/photos/home/virtual.jpg";
import testImage from "@/assets/photos/home/test.jpg";
import faqImg from "@/assets/photos/home/FAQ.jpg";
import meredianImg from "@/assets/photos/home/newspaper.webp";
import { brand } from "@/theme";

export default function UsefulFunctions({ t, linkToNewspaper }) {
    return (
        <Box component="section" aria-labelledby="useful-functions" sx={{ pt: { xs: 8, md: 12 } }}>
            <Container maxWidth="lg">
                <Box sx={{ mb: { xs: 3, md: 4 } }}>
                    <Typography id="useful-functions" variant="h2" sx={{ color: brand.ink, mb: 1 }}>
                        {t("usefulFunctions")}
                    </Typography>
                    <Typography sx={{ color: "text.secondary", fontSize: { xs: 16, md: 18 } }}>
                        {t("recommendTry")}
                    </Typography>
                </Box>

                {/* Bento: tour is the hero card, the rest fill the right side */}
                <Box sx={{
                    display: "grid",
                    gap: { xs: 2, md: 2.5 },
                    gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(4, 1fr)" },
                    gridTemplateRows: { md: "250px 250px" },
                }}>
                    <FunctionCard big href="/features/virtual-tour" image={virtualImg} title={t("virtualTour")} desc={t("tourDesc")}
                                  sx={{ gridColumn: { sm: "1 / -1", md: "1 / 3" }, gridRow: { md: "1 / 3" }, minHeight: { xs: 300, sm: 340 } }} />
                    <FunctionCard href="/features/profile-tests" image={testImage} title={t("profileTests")} desc={t("testsDesc")} />
                    <FunctionCard href={linkToNewspaper} external image={meredianImg} title={t("newspaper")} desc={t("paperDesc")} />
                    <FunctionCard href="#faq-section" image={faqImg} title={t("faq")} desc={t("faqDesc")}
                                  sx={{ gridColumn: { sm: "1 / -1", md: "3 / 5" } }} />
                </Box>
            </Container>
        </Box>
    );
}
