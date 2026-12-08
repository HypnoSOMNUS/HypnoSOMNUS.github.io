import { ChapterData } from '../../types/course';

// Plaintext Analog CMOS chapters are encrypted inside ./analogVault.enc.ts (AES-256-GCM)
// and decrypted dynamically in the browser upon password verification.
export const ANALOG_VLSI_CHAPTERS: ChapterData[] = [];
