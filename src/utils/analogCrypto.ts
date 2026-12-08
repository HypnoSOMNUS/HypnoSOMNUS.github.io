import {
  ChapterData,
  ExamQuestion,
  ExamStep,
  ExamTopicFrequency,
  FlashcardItem,
  FormulaCard,
  LabMetaItem,
} from '../types/course';
import { EncryptedVaultBlob, VLSI_ANALOG_VAULT } from '../data/vlsi/analogVault.enc';

export interface EncryptedExamSolution {
  hint: string;
  steps: ExamStep[];
  finalAnswer: string;
  finalLatex?: string;
}

export interface AnalogVaultPayload {
  chapters: ChapterData[];
  labs: LabMetaItem[];
  formulas: FormulaCard[];
  flashcards: FlashcardItem[];
  examQuestions: ExamQuestion[];
  analyticsTopics: ExamTopicFrequency[];
  solutionsById?: Record<string, EncryptedExamSolution>;
}

function base64ToBytes(b64: string): Uint8Array<ArrayBuffer> {
  const binary = atob(b64);
  const buf = new ArrayBuffer(binary.length);
  const bytes = new Uint8Array(buf);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function decryptAnalogVault(
  password: string,
  blob: EncryptedVaultBlob = VLSI_ANALOG_VAULT,
): Promise<AnalogVaultPayload> {
  const trimmed = password.trim();
  if (!trimmed) {
    throw new Error('Empty password');
  }
  if (typeof window === 'undefined' || !window.crypto?.subtle) {
    throw new Error('Web Crypto API unavailable (requires HTTPS or localhost)');
  }

  const enc = new TextEncoder();
  const dec = new TextDecoder();

  const salt = base64ToBytes(blob.salt);
  const iv = base64ToBytes(blob.iv);
  const ciphertext = base64ToBytes(blob.ciphertext);

  const keyMaterial = await window.crypto.subtle.importKey(
    'raw',
    enc.encode(trimmed),
    { name: 'PBKDF2' },
    false,
    ['deriveKey'],
  );

  const aesKey = await window.crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt,
      iterations: blob.iterations,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt'],
  );

  const plainBuffer = await window.crypto.subtle.decrypt(
    { name: 'AES-GCM', iv },
    aesKey,
    ciphertext,
  );

  const jsonStr = dec.decode(plainBuffer);
  return JSON.parse(jsonStr) as AnalogVaultPayload;
}
