// Models the public site reads without login (see frontend fetch calls). Everything else needs a session.
const PUBLIC_READ_MODELS = new Set([
    'content', 'pagesection', 'faq', 'externallink', 'lyceumstats', 'clubs', 'workingarea',
    'person', 'personcategory', 'documentreport', 'discipline', 'disciplinesubitem',
    'specialization', 'location', 'testquestion',
]);

/** Path without basePath, e.g. "/admin/api/admin/faq" -> "/api/admin/faq". */
export function normalizeApiPath(pathname: string) {
    return pathname.replace(/^\/admin(?=\/api\/)/, '');
}

export function isPublicApiRequest(method: string, pathname: string) {
    if (method !== 'GET' && method !== 'HEAD') return false;
    const path = normalizeApiPath(pathname);
    if (path.startsWith('/api/media/')) return true;
    const m = path.match(/^\/api\/admin\/([^/]+)(?:\/[^/]+)?\/?$/);
    return !!m && PUBLIC_READ_MODELS.has(m[1].toLowerCase());
}
