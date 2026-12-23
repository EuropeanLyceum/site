// Title-like field each model is listed/shown by; the first one a model has is required on create.
const TITLE_KEYS = ['titleUk', 'fullNameUk', 'nameUk', 'questionUk'];

/** Field that must be filled to create a record of a model with these fields, or null if none applies. */
export function requiredTitleKey(fieldNames: string[]): string | null {
    return TITLE_KEYS.find((k) => fieldNames.includes(k)) ?? null;
}

type FieldInfo = { name: string; type: string };

/**
 * English texts are optional for editors, but some *En columns are NOT NULL: store '' for a blank one
 * (the site falls back to Ukrainian) instead of failing the whole save. Applies to every *En text:
 * Prisma 7's runtime metadata doesn't say which columns are required.
 * On update pass onlyPresent, so fields absent from the payload are not wiped.
 */
export function blankEnglish(fields: readonly FieldInfo[], data: Record<string, unknown>, onlyPresent = false): Record<string, unknown> {
    const blanks = fields
        .filter((f) => f.type === 'String' && f.name.endsWith('En') && data[f.name] == null && (!onlyPresent || f.name in data))
        .map((f) => [f.name, '']);
    return { ...data, ...Object.fromEntries(blanks) };
}

/** Error message for a create payload missing its title, or null when it is fine. */
export function missingTitleError(fieldNames: string[], data: Record<string, unknown>, labels: Record<string, string> = {}): string | null {
    const key = requiredTitleKey(fieldNames);
    if (!key) return null;
    const value = data[key];
    return typeof value === 'string' && value.trim() ? null : `Заповніть обов'язкове поле «${labels[key] || key}».`;
}
