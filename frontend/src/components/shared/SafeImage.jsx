'use client';
import NextImage from 'next/image';
import { useState } from 'react';

/**
 * Drop-in for next/image that tolerates content data as it is: an empty src or a URL that
 * no longer loads renders `fallback` (if given) or nothing, instead of a broken-image icon.
 */
export default function SafeImage({ fallback, onError, ...props }) {
    const [failedSrc, setFailedSrc] = useState(null);
    const src = props.src;
    const broken = !src || failedSrc === src;

    if (broken) return fallback ? <NextImage {...props} src={fallback} /> : null;
    return <NextImage {...props} onError={(e) => { setFailedSrc(src); onError?.(e); }} />;
}
