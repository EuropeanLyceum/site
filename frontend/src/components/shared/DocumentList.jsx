import { Box, Link, Stack, Typography } from '@mui/material';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import { fileLabel } from '@/utils/file';

/** Downloadable files of a report. `l(uk, en)` picks the text for the current language. */
export default function DocumentList({ documents = [], l }) {
    return (
        <Stack spacing={1.5} sx={{ my: 1 }}>
            {documents.map((doc) => (
                <Box key={doc.id} sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, p: 1.5, borderRadius: 2, '&:hover': { bgcolor: 'rgba(24, 43, 161, 0.04)' }, transition: '0.2s' }}>
                    <InsertDriveFileIcon sx={{ color: '#182BA1', mt: 0.5 }} />
                    {/* file names are often one long word_with_underscores: let them wrap on phones */}
                    <Box sx={{ minWidth: 0, overflowWrap: 'anywhere' }}>
                        <Link href={doc.url} target="_blank" rel="noopener noreferrer" sx={{ fontWeight: 600, color: '#182BA1', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                            {l(doc.nameUk, doc.nameEn)}
                        </Link>
                        <Typography sx={{ fontSize: 12, color: '#64748B' }}>
                            {fileLabel(doc)} {doc.fileSize && `• ${doc.fileSize}`}
                        </Typography>
                    </Box>
                </Box>
            ))}
        </Stack>
    );
}
