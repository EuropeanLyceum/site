// Title-like field each model is listed/shown by; the first one a model has is required on create.
const TITLE_KEYS = ['titleUk', 'fullNameUk', 'nameUk', 'questionUk'];

/** Field that must be filled to create a record of a model with these fields, or null if none applies. */
export function requiredTitleKey(fieldNames: string[]): string | null {
    return TITLE_KEYS.find((k) => fieldNames.includes(k)) ?? null;
}

/** Error message for a create payload missing its title, or null when it is fine. */
export function missingTitleError(fieldNames: string[], data: Record<string, unknown>, labels: Record<string, string> = {}): string | null {
    const key = requiredTitleKey(fieldNames);
    if (!key) return null;
    const value = data[key];
    return typeof value === 'string' && value.trim() ? null : `Заповніть обов'язкове поле «${labels[key] || key}».`;
}
