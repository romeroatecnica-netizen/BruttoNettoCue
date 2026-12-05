import {
  ALL_TAX_CLASSES,
  BUNDESLAENDER,
  CalculationResult,
  CalculatorInput,
  DEFAULT_CALCULATOR_INPUT,
  TaxClassComparisonRow,
  formatCurrency,
} from './bruttoNettoEngine';
import { LocaleCode, TranslationDict } from '../i18n/translations';
import { getCanonicalUrlForLocale } from './seoSync';

const STORAGE_KEY = 'bruttonettocue_state_v1';

export function encodeStateToHash(input: CalculatorInput): string {
  const json = JSON.stringify(input);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `#g=${base64}`;
}

export function decodeStateFromHash(hash: string): Partial<CalculatorInput> | null {
  try {
    if (!hash || !hash.startsWith('#g=')) return null;
    const raw = hash.slice(3);
    const padded = raw.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((raw.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);
    return sanitizeCalculatorInput(parsed);
  } catch {
    return null;
  }
}

export function sanitizeCalculatorInput(raw: unknown): CalculatorInput | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;

  const num = (key: string, fallback: number, min = 0, max = 10_000_000): number => {
    const val = Number(obj[key]);
    if (!Number.isFinite(val)) return fallback;
    return Math.min(max, Math.max(min, val));
  };

  const taxClass = ALL_TAX_CLASSES.includes(obj.taxClass as CalculatorInput['taxClass'])
    ? (obj.taxClass as CalculatorInput['taxClass'])
    : DEFAULT_CALCULATOR_INPUT.taxClass;

  const bundesland = BUNDESLAENDER.some((b) => b.code === obj.bundesland)
    ? (obj.bundesland as CalculatorInput['bundesland'])
    : DEFAULT_CALCULATOR_INPUT.bundesland;

  const payPeriod = obj.payPeriod === 'monthly' || obj.payPeriod === 'annual' ? obj.payPeriod : 'annual';
  const churchTax =
    obj.churchTax === 'none' || obj.churchTax === '8' || obj.churchTax === '9'
      ? obj.churchTax
      : DEFAULT_CALCULATOR_INPUT.churchTax;
  const healthInsuranceType = obj.healthInsuranceType === 'pkv' ? 'pkv' : 'gkv';

  return {
    grossAmount: num('grossAmount', DEFAULT_CALCULATOR_INPUT.grossAmount, 0, 5_000_000),
    payPeriod,
    taxClass,
    bundesland,
    churchTax,
    healthInsuranceType,
    kvZusatzbeitragPct: num('kvZusatzbeitragPct', DEFAULT_CALCULATOR_INPUT.kvZusatzbeitragPct, 0, 8),
    pkvMonthlyPremium: num('pkvMonthlyPremium', DEFAULT_CALCULATOR_INPUT.pkvMonthlyPremium, 0, 5000),
    pkvEmployerSubsidy:
      typeof obj.pkvEmployerSubsidy === 'boolean'
        ? obj.pkvEmployerSubsidy
        : DEFAULT_CALCULATOR_INPUT.pkvEmployerSubsidy,
    pflegeChildlessSurcharge:
      typeof obj.pflegeChildlessSurcharge === 'boolean'
        ? obj.pflegeChildlessSurcharge
        : DEFAULT_CALCULATOR_INPUT.pflegeChildlessSurcharge,
    childrenCount: Math.round(num('childrenCount', DEFAULT_CALCULATOR_INPUT.childrenCount, 0, 10)),
    rvRateTotalPct: num('rvRateTotalPct', DEFAULT_CALCULATOR_INPUT.rvRateTotalPct, 0, 35),
    avRateTotalPct: num('avRateTotalPct', DEFAULT_CALCULATOR_INPUT.avRateTotalPct, 0, 15),
    grundfreibetrag: num('grundfreibetrag', DEFAULT_CALCULATOR_INPUT.grundfreibetrag, 0, 40000),
    monthlyPreTaxBav: num('monthlyPreTaxBav', DEFAULT_CALCULATOR_INPUT.monthlyPreTaxBav, 0, 5000),
    annualBonus: num('annualBonus', DEFAULT_CALCULATOR_INPUT.annualBonus, 0, 2_000_000),
    bbgKvPvAnnual: num('bbgKvPvAnnual', DEFAULT_CALCULATOR_INPUT.bbgKvPvAnnual, 12000, 300000),
    bbgRvAvAnnual: num('bbgRvAvAnnual', DEFAULT_CALCULATOR_INPUT.bbgRvAvAnnual, 12000, 400000),
    solzEnabled:
      typeof obj.solzEnabled === 'boolean' ? obj.solzEnabled : DEFAULT_CALCULATOR_INPUT.solzEnabled,
    note: typeof obj.note === 'string' ? obj.note.slice(0, 600) : '',
  };
}

export function loadSavedState(): CalculatorInput {
  if (typeof window === 'undefined') return DEFAULT_CALCULATOR_INPUT;
  const fromHash = decodeStateFromHash(window.location.hash);
  if (fromHash) {
    return { ...DEFAULT_CALCULATOR_INPUT, ...fromHash };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CALCULATOR_INPUT;
    const sanitized = sanitizeCalculatorInput(JSON.parse(raw));
    return sanitized ?? DEFAULT_CALCULATOR_INPUT;
  } catch {
    return DEFAULT_CALCULATOR_INPUT;
  }
}

export function saveStateLocally(input: CalculatorInput): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(input));
  } catch {
    // Ignore storage quota errors
  }
}

export function buildShareUrl(input: CalculatorInput, locale: LocaleCode): string {
  const base = getCanonicalUrlForLocale(locale);
  const hash = encodeStateToHash(input);
  return `${base}${hash}`;
}

export function buildWhatsAppShareUrl(
  input: CalculatorInput,
  result: CalculationResult,
  locale: LocaleCode,
  dict: TranslationDict,
): string {
  const shareUrl = buildShareUrl(input, locale);
  const text = [
    `BruttoNettoCue (${dict.taxClassLabel}: ${input.taxClass})`,
    `${dict.rowGrossTotal}: ${formatCurrency(result.grossTotal.annual, locale, 0)}/yr`,
    `${dict.kpiNetMonthly}: ${formatCurrency(result.netPay.monthly, locale, 2)}/mo`,
    `${dict.kpiNetAnnual}: ${formatCurrency(result.netPay.annual, locale, 2)}/yr`,
    shareUrl,
  ].join('\n');
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function downloadJsonScenario(input: CalculatorInput): void {
  const payload = {
    app: 'BruttoNettoCue',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    scenario: input,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  triggerDownload(blob, `bruttonettocue-class-${input.taxClass}.json`);
}

export function downloadCsvReport(
  input: CalculatorInput,
  result: CalculationResult,
  comparison: TaxClassComparisonRow[],
  dict: TranslationDict,
): void {
  const esc = (val: string | number) => `"${String(val).replace(/"/g, '""')}"`;
  const lines: string[] = [];

  lines.push([esc(dict.colItem), esc(dict.colMonthly), esc(dict.colAnnual)].join(','));
  const rows: [string, number, number][] = [
    [dict.rowGrossTotal, result.grossTotal.monthly, result.grossTotal.annual],
    [dict.rowBavPreTax, -result.preTaxBav.monthly, -result.preTaxBav.annual],
    [dict.rowLohnsteuer, -result.lohnsteuer.monthly, -result.lohnsteuer.annual],
    [dict.rowSolz, -result.solz.monthly, -result.solz.annual],
    [dict.rowKirchensteuer, -result.kirchensteuer.monthly, -result.kirchensteuer.annual],
    [dict.rowKv, -result.kvEmployee.monthly, -result.kvEmployee.annual],
    [dict.rowPv, -result.pvEmployee.monthly, -result.pvEmployee.annual],
    [dict.rowRv, -result.rvEmployee.monthly, -result.rvEmployee.annual],
    [dict.rowAv, -result.avEmployee.monthly, -result.avEmployee.annual],
    [dict.rowNetPay, result.netPay.monthly, result.netPay.annual],
  ];
  for (const [label, m, a] of rows) {
    lines.push([esc(label), m.toFixed(2), a.toFixed(2)].join(','));
  }

  lines.push('');
  lines.push(
    [
      esc(dict.colClass),
      esc(dict.colNetMonthly),
      esc(dict.colNetAnnual),
      esc(dict.colDiffMonthly),
      esc(dict.colDiffAnnual),
      esc(dict.colTotalDeductionPct),
    ].join(','),
  );
  for (const row of comparison) {
    lines.push(
      [
        esc(row.taxClass),
        row.netMonthly.toFixed(2),
        row.netAnnual.toFixed(2),
        row.deltaMonthly.toFixed(2),
        row.deltaAnnual.toFixed(2),
        row.effectiveDeductionPct.toFixed(2),
      ].join(','),
    );
  }

  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  triggerDownload(blob, `bruttonettocue-class-${input.taxClass}.csv`);
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
