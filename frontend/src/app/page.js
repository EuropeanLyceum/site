'use client';
import { useState, useEffect } from "react";
import Hero from "@/components/Home/Hero/Hero";
import UsefulFunctions from "@/components/Home/UsefulFunctions/UsefulFunctions";
import Statistics from "@/components/Home/Statistics/Statistics";
import FAQSection from "@/components/Home/FAQSection/FAQSection";
import LatestNews from "@/components/Home/LatestNews/LatestNews";
import { useTranslation } from "@/contexts/TranslationProvider";
import { getJSONCached } from "@/utils/api";

export default function MainPage() {
    const { t, locale } = useTranslation("home");
    const [faqItems, setFaqItems] = useState([]);
    const [heroData, setHeroData] = useState(null);
    const [stats, setStats] = useState(null);
    const [link, setLink] = useState(null);

    // Records carry both languages, so load once; switching language only re-renders.
    useEffect(() => {
        fetch('/admin/api/admin/faq')
            .then(res => res.json())
            .then(response => setFaqItems(response.data || []))
            .catch(err => console.error("FAQ Error:", err));

        // {} = "loaded, nothing set": hero falls back to the default title instead of a skeleton forever
        fetch('/admin/api/admin/pageSection?type=HOME_HERO')
            .then(res => res.json())
            .then(response => setHeroData(response.data?.[0] || {}))
            .catch(err => { console.error("Hero Error:", err); setHeroData({}); });

        getJSONCached('/admin/api/admin/lyceumStats/1')
            .then(data => { if (!data.error) setStats(data); })
            .catch(err => console.error("Stats Error:", err));

        fetch('/admin/api/admin/externalLink?pageKey=NEWSPAPER')
            .then(res => res.json())
            .then(data => { if (!data.error) setLink(data.data?.[0]?.url || null); })
            .catch(err => console.error("Link Error:", err));
    }, []);

    const isEn = locale === "en";
    const faqs = faqItems.map(item => ({
        id: item.id,
        label: (isEn && item.questionEn) ? item.questionEn : item.questionUk,
        text: (isEn && item.answerEn) ? item.answerEn : item.answerUk,
    }));

    return (
        <>
            <Hero t={t} locale={locale} data={heroData} />
            <Statistics t={t} stats={stats} />
            <LatestNews t={t} locale={locale} />
            <UsefulFunctions t={t} linkToNewspaper={link}/>
            <FAQSection
                t={t}
                options={faqs}
                title={t("faqTitle")}
                email={stats?.email}
            />
        </>
    );
}
