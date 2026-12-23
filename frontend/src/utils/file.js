/** Short file type for display: the extension, because MIME names like "vnd.openxmlformats-…" mean nothing to visitors. */
export const fileLabel = ({ url, nameUk } = {}) =>
    [url, nameUk].map((s) => /\.([a-z0-9]{2,5})$/i.exec(s || '')?.[1]).find(Boolean)?.toUpperCase() || 'FILE';
