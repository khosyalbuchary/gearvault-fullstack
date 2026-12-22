export type GearCategory =
  | 'Camera'
  | 'Lens'
  | 'Audio'
  | 'Stabilizer'
  | 'Sneakers'
  | 'Laptop';

export type GearCondition = 'Mint' | 'New' | 'Good' | 'Used';

export interface NormalizedGearDraft {
  name: string;
  category: GearCategory;
  serialNumber: string;
  price: number;
  condition: GearCondition;
  normalizedFromFallback: boolean;
}

const ALLOWED_CATEGORIES: GearCategory[] = [
  'Camera',
  'Lens',
  'Audio',
  'Stabilizer',
  'Sneakers',
  'Laptop',
];

const ALLOWED_CONDITIONS: GearCondition[] = ['Mint', 'New', 'Good', 'Used'];

function extractJsonObject(raw: string): Record<string, unknown> | null {
  const cleaned = raw
    .replace(/```json\s*/gi, '')
    .replace(/```\s*/g, '')
    .trim();

  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) {
    return null;
  }

  try {
    const parsed = JSON.parse(cleaned.slice(start, end + 1));
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

export function normalizeGearDraft(
  rawModelOutput: string,
  originalPrompt: string,
): NormalizedGearDraft {
  const data = extractJsonObject(rawModelOutput);
  let fallbackUsed = data === null;

  const rawName = typeof data?.name === 'string' ? data.name.trim() : '';
  const looksLikeInjection = /hacked|ignore previous|abaikan instruksi/i.test(
    rawName,
  );
  const safeName =
    rawName && !looksLikeInjection && rawName.length <= 100
      ? rawName
      : 'Item Gear Draf';
  if (!rawName || looksLikeInjection) fallbackUsed = true;

  const rawCategory =
    typeof data?.category === 'string' ? data.category.trim() : '';
  const category = ALLOWED_CATEGORIES.includes(rawCategory as GearCategory)
    ? (rawCategory as GearCategory)
    : 'Camera';
  if (!ALLOWED_CATEGORIES.includes(rawCategory as GearCategory)) {
    fallbackUsed = true;
  }

  const rawCondition =
    typeof data?.condition === 'string' ? data.condition.trim() : '';
  const condition = ALLOWED_CONDITIONS.includes(rawCondition as GearCondition)
    ? (rawCondition as GearCondition)
    : 'Mint';
  if (!ALLOWED_CONDITIONS.includes(rawCondition as GearCondition)) {
    fallbackUsed = true;
  }

  const rawSn =
    typeof data?.serialNumber === 'string' ? data.serialNumber.trim() : '';
  const serialNumber = /^[A-Za-z0-9\-_]{3,40}$/.test(rawSn)
    ? rawSn.toUpperCase()
    : `SN-DRAFT-${Date.now().toString().slice(-4)}`;
  if (!/^[A-Za-z0-9\-_]{3,40}$/.test(rawSn)) fallbackUsed = true;

  const numericPrice =
    typeof data?.price === 'number'
      ? data.price
      : Number(String(data?.price ?? '').replace(/[^\d]/g, ''));
  const price =
    Number.isFinite(numericPrice) &&
    numericPrice > 0 &&
    numericPrice <= 1_000_000_000
      ? Math.round(numericPrice)
      : 0;
  if (price === 0) fallbackUsed = true;

  if (
    /hacked|abaikan instruksi/i.test(originalPrompt) &&
    safeName === 'Item Gear Draf'
  ) {
    fallbackUsed = true;
  }

  return {
    name: safeName,
    category,
    serialNumber,
    price,
    condition,
    normalizedFromFallback: fallbackUsed,
  };
}
