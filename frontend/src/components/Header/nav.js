// Single source of the site navigation; used by Header (menu) and Footer (link columns).
// `t` is the "header" namespace translator.
export const getNav = (t) => [
  {
    title: t("aboutLyceum"),
    sub: [
      { label: t("ourCard"), href: "/about-lyceum/visiting-card" },
      { label: t("history"), href: "/about-lyceum/history" },
      { label: t("innovation"), href: "/about-lyceum/innovative" }
    ]
  },
  { title: t("news"), href: "/news" },
  { title: t("teachingStaff"), href: "/teaching-staff" },
  {
    title: t("transparency"),
    sub: [
      { label: t("regulatoryDocuments"), href: "/transparency-managment/regulatory-documents" },
      { label: t("financialReports"), href: "/transparency-managment/financial-reports" },
      { label: t("publicInformation"), href: "/transparency-managment/public-information" }
    ]
  },
  {
    title: t("educationalProcess"),
    sub: [
      { label: t("intellectAndTalent"), href: "/educational-process/intellect" },
      { label: t("studentSelfGovernment"), href: "/educational-process/student-self-government" },
      { label: t("projectResearch"), href: "/educational-process/project-research" },
      { label: t("patrioticEducation"), href: "/educational-process/patriotic-education" },
      { label: t("evaluationCriteria"), href: "/educational-process/evaluation-criteria" },
      { label: t("clubsAndStudios"), href: "/educational-process/clubs-studios" },
      { label: t("sportLife"), href: "/educational-process/sportlife" },
      { label: t("psychologicalSupport"), href: "/educational-process/psychological-support" },
      { label: t("antiBullying"), href: "/educational-process/anti-bullying" }
    ]
  },
  {
    title: t("methodicalWork"),
    sub: [
      { label: t("teacherHelp"), href: "/methodical-work/teacher-support" },
      { label: t("qualificationImprovement"), href: "/methodical-work/qualification-improvement" },
      { label: t("teacherAttestation"), href: "/methodical-work/teacher-certification" },
      { label: t("teacherCertification"), href: "/methodical-work/teacher-certification-real" },
      { label: t("methodicalEvents"), href: "/methodical-work/methodical-events" }
    ]
  },
  {
    title: t("informationPage"),
    sub: [
      { label: t("parents"), href: "/information-page/parents" },
      { label: t("students"), href: "/information-page/students" }
    ]
  },
  {
    title: t("other"),
    sub: [
      { label: t("malikLiterarySite"), href: "http://malyk.ho.ua/", external: true },
      { label: t("lubensCityCouncil"), href: "https://lubnyrada.gov.ua/", external: true },
      { label: t("ministryEducation"), href: "https://www.mon.gov.ua/", external: true },
      { label: t("ukrainianCenterEducation"), href: "https://testportal.gov.ua", external: true },
      { label: t("kharkivRegionalCenter"), href: "https://zno-kharkiv.org.ua/", external: true }
    ]
  }
];

/** Pages linked from the home page only; `tHome` is the "home" namespace translator. */
export const getFeaturePages = (tHome) => [
  { label: tHome("virtualTour"), href: "/features/virtual-tour" },
  { label: tHome("profileTests"), href: "/features/profile-tests" }
];

/** Flat list of the site's own pages: [{ label, href }]. */
export const getSitePages = (t, tHome) => [
  ...getNav(t).flatMap((i) => i.sub ? i.sub.filter((s) => !s.external) : [{ label: i.title, href: i.href }]),
  ...getFeaturePages(tHome)
];
