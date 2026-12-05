export type PayPeriod = 'monthly' | 'annual';
export type TaxClass = 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI';
export type Bundesland = 'BY' | 'BW' | 'BE' | 'NW' | 'HH' | 'HE' | 'NI' | 'SN' | 'OTHER';
export type ChurchTaxOption = 'none' | '8' | '9';
export type HealthInsuranceType = 'gkv' | 'pkv';

export interface CalculatorInput {
  grossAmount: number;
  payPeriod: PayPeriod;
  taxClass: TaxClass;
  bundesland: Bundesland;
  churchTax: ChurchTaxOption;
  healthInsuranceType: HealthInsuranceType;
  kvZusatzbeitragPct: number;
  pkvMonthlyPremium: number;
  pkvEmployerSubsidy: boolean;
  pflegeChildlessSurcharge: boolean;
  childrenCount: number;
  rvRateTotalPct: number;
  avRateTotalPct: number;
  grundfreibetrag: number;
  monthlyPreTaxBav: number;
  annualBonus: number;
  bbgKvPvAnnual: number;
  bbgRvAvAnnual: number;
  solzEnabled: boolean;
  note: string;
}

export interface PeriodAmounts {
  annual: number;
  monthly: number;
  biweekly: number;
  weekly: number;
}

export interface CalculationResult {
  taxClass: TaxClass;
  grossTotal: PeriodAmounts;
  grossBase: PeriodAmounts;
  bonusAnnual: number;
  preTaxBav: PeriodAmounts;
  bavTaxFreeAnnual: number;
  bavSvFreeAnnual: number;
  taxableIncomeAnnual: number;
  lohnsteuer: PeriodAmounts;
  solz: PeriodAmounts;
  kirchensteuer: PeriodAmounts;
  totalTaxes: PeriodAmounts;
  kvEmployee: PeriodAmounts;
  pvEmployee: PeriodAmounts;
  rvEmployee: PeriodAmounts;
  avEmployee: PeriodAmounts;
  totalSocialSecurity: PeriodAmounts;
  totalDeductions: PeriodAmounts;
  netPay: PeriodAmounts;
  employerKv: number;
  employerPv: number;
  employerRv: number;
  employerAv: number;
  employerTotalAnnual: number;
  effectiveTaxRatePct: number;
  effectiveSocialRatePct: number;
  effectiveTotalDeductionPct: number;
  marginalTaxRatePct: number;
}

export interface TaxClassComparisonRow {
  taxClass: TaxClass;
  netMonthly: number;
  netAnnual: number;
  deltaMonthly: number;
  deltaAnnual: number;
  taxesAnnual: number;
  socialAnnual: number;
  effectiveDeductionPct: number;
  isCurrent: boolean;
}

export interface PresetScenario {
  id: string;
  labelKey: string;
  input: Partial<CalculatorInput>;
}

export const ALL_TAX_CLASSES: TaxClass[] = ['I', 'II', 'III', 'IV', 'V', 'VI'];

export const BUNDESLAENDER: { code: Bundesland; churchRate: '8' | '9'; labelDe: string; labelEn: string }[] = [
  { code: 'BY', churchRate: '8', labelDe: 'Bayern (8 % KiSt)', labelEn: 'Bavaria (8% Church Tax)' },
  { code: 'BW', churchRate: '8', labelDe: 'Baden-Württemberg (8 % KiSt)', labelEn: 'Baden-Württemberg (8% Church Tax)' },
  { code: 'BE', churchRate: '9', labelDe: 'Berlin (9 % KiSt)', labelEn: 'Berlin (9% Church Tax)' },
  { code: 'NW', churchRate: '9', labelDe: 'Nordrhein-Westfalen (9 % KiSt)', labelEn: 'North Rhine-Westphalia (9% Church Tax)' },
  { code: 'HH', churchRate: '9', labelDe: 'Hamburg (9 % KiSt)', labelEn: 'Hamburg (9% Church Tax)' },
  { code: 'HE', churchRate: '9', labelDe: 'Hessen (9 % KiSt)', labelEn: 'Hesse (9% Church Tax)' },
  { code: 'NI', churchRate: '9', labelDe: 'Niedersachsen (9 % KiSt)', labelEn: 'Lower Saxony (9% Church Tax)' },
  { code: 'SN', churchRate: '9', labelDe: 'Sachsen (9 % KiSt · PV-Sonderregel)', labelEn: 'Saxony (9% Church Tax · PV Rule)' },
  { code: 'OTHER', churchRate: '9', labelDe: 'Übrige Bundesländer (9 % KiSt)', labelEn: 'Other Federal States (9% Church Tax)' },
];

export const DEFAULT_CALCULATOR_INPUT: CalculatorInput = {
  grossAmount: 68000,
  payPeriod: 'annual',
  taxClass: 'I',
  bundesland: 'BY',
  churchTax: '8',
  healthInsuranceType: 'gkv',
  kvZusatzbeitragPct: 2.5,
  pkvMonthlyPremium: 640,
  pkvEmployerSubsidy: true,
  pflegeChildlessSurcharge: true,
  childrenCount: 0,
  rvRateTotalPct: 18.6,
  avRateTotalPct: 2.6,
  grundfreibetrag: 12096,
  monthlyPreTaxBav: 0,
  annualBonus: 0,
  bbgKvPvAnnual: 66150,
  bbgRvAvAnnual: 96600,
  solzEnabled: true,
  note: '',
};

export const PRESET_SCENARIOS: PresetScenario[] = [
  {
    id: 'single_munich',
    labelKey: 'presetSingleMunich',
    input: {
      grossAmount: 68000,
      payPeriod: 'annual',
      taxClass: 'I',
      bundesland: 'BY',
      churchTax: '8',
      healthInsuranceType: 'gkv',
      kvZusatzbeitragPct: 2.5,
      pflegeChildlessSurcharge: true,
      childrenCount: 0,
      monthlyPreTaxBav: 0,
      annualBonus: 0,
    },
  },
  {
    id: 'married_switch',
    labelKey: 'presetMarriedSwitch',
    input: {
      grossAmount: 85000,
      payPeriod: 'annual',
      taxClass: 'III',
      bundesland: 'NW',
      churchTax: 'none',
      healthInsuranceType: 'gkv',
      kvZusatzbeitragPct: 2.5,
      pflegeChildlessSurcharge: false,
      childrenCount: 1,
      monthlyPreTaxBav: 200,
      annualBonus: 0,
    },
  },
  {
    id: 'berlin_expat',
    labelKey: 'presetBerlinExpat',
    input: {
      grossAmount: 78000,
      payPeriod: 'annual',
      taxClass: 'I',
      bundesland: 'BE',
      churchTax: 'none',
      healthInsuranceType: 'gkv',
      kvZusatzbeitragPct: 2.5,
      pflegeChildlessSurcharge: true,
      childrenCount: 0,
      monthlyPreTaxBav: 0,
      annualBonus: 0,
    },
  },
  {
    id: 'side_job',
    labelKey: 'presetSideJob',
    input: {
      grossAmount: 24000,
      payPeriod: 'annual',
      taxClass: 'VI',
      bundesland: 'HE',
      churchTax: 'none',
      healthInsuranceType: 'gkv',
      kvZusatzbeitragPct: 2.5,
      pflegeChildlessSurcharge: true,
      childrenCount: 0,
      monthlyPreTaxBav: 0,
      annualBonus: 0,
    },
  },
];

function toPeriodAmounts(annualValue: number): PeriodAmounts {
  const safe = Number.isFinite(annualValue) ? annualValue : 0;
  return {
    annual: safe,
    monthly: safe / 12,
    biweekly: safe / 26,
    weekly: safe / 52,
  };
}

/**
 * Progressive German Income Tax (§ 32a EStG) parameterized by Grundfreibetrag.
 * Maintains exact mathematical continuity across tariff zones when Grundfreibetrag is adjusted.
 */
export function calculateESt32a(zveInput: number, grundfreibetrag: number): { tax: number; marginalRate: number } {
  const x = Math.max(0, Math.floor(zveInput));
  const gfb = Math.max(0, Math.round(grundfreibetrag));

  const zone2End = gfb + 5347; // 17,443 at GFB 12,096
  const zone3End = Math.max(zone2End + 1000, 68480);
  const zone4End = 277825;

  if (x <= gfb) {
    return { tax: 0, marginalRate: 0 };
  }

  const y2Span = (zone2End - gfb) / 10000;
  const coeffA2 = ((0.2397 - 0.14) / (2 * y2Span)) * 10000;
  const taxAtZone2End = (coeffA2 * y2Span + 1400) * y2Span;

  if (x <= zone2End) {
    const y = (x - gfb) / 10000;
    const tax = Math.floor((coeffA2 * y + 1400) * y);
    const marginalRate = Math.min(0.45, Math.max(0.14, (2 * coeffA2 * y + 1400) / 10000));
    return { tax, marginalRate };
  }

  const z3Span = (zone3End - zone2End) / 10000;
  const coeffA3 = ((0.42 - 0.2397) / (2 * z3Span)) * 10000;
  const taxAtZone3End = (coeffA3 * z3Span + 2397) * z3Span + taxAtZone2End;

  if (x <= zone3End) {
    const z = (x - zone2End) / 10000;
    const tax = Math.floor((coeffA3 * z + 2397) * z + taxAtZone2End);
    const marginalRate = Math.min(0.42, (2 * coeffA3 * z + 2397) / 10000);
    return { tax, marginalRate };
  }

  const taxAtZone4End = 0.42 * (zone4End - zone3End) + taxAtZone3End;

  if (x <= zone4End) {
    const tax = Math.floor(0.42 * (x - zone3End) + taxAtZone3End);
    return { tax, marginalRate: 0.42 };
  }

  const tax = Math.floor(0.45 * (x - zone4End) + taxAtZone4End);
  return { tax, marginalRate: 0.45 };
}

function computeLohnsteuerForClass(
  taxGrossAnnual: number,
  taxClass: TaxClass,
  grundfreibetrag: number,
  childrenCount: number,
  vorsorgepauschaleAnnual: number,
): { lohnsteuerAnnual: number; taxableIncomeAnnual: number; marginalRatePct: number } {
  const werbungskosten = taxClass === 'VI' ? 0 : 1230;
  const sonderausgaben = taxClass === 'VI' ? 0 : taxClass === 'III' ? 72 : 36;
  const entlastungsbetrag = taxClass === 'II' ? 4260 + Math.max(0, childrenCount - 1) * 240 : 0;

  const zvE = Math.max(
    0,
    taxGrossAnnual - werbungskosten - sonderausgaben - entlastungsbetrag - vorsorgepauschaleAnnual,
  );

  if (zvE <= 0) {
    return { lohnsteuerAnnual: 0, taxableIncomeAnnual: 0, marginalRatePct: 0 };
  }

  if (taxClass === 'III') {
    const res = calculateESt32a(zvE / 2, grundfreibetrag);
    return {
      lohnsteuerAnnual: Math.floor(res.tax * 2),
      taxableIncomeAnnual: zvE,
      marginalRatePct: res.marginalRate * 100,
    };
  }

  if (taxClass === 'V' || taxClass === 'VI') {
    // § 39b Abs. 2 S. 7 EStG statutory Class V/VI progression without personal basic allowance
    const st1 = calculateESt32a(zvE * 1.25, grundfreibetrag);
    const st2 = calculateESt32a(zvE * 0.75, grundfreibetrag);
    let tax = Math.floor(2 * (st1.tax - st2.tax));

    // Entry minimum rate 14% above 0 in V/VI and ceiling against 42%/45% top brackets
    const minEntryTax = Math.floor(zvE * 0.14);
    const topZoneStart = 68480;
    const capTax =
      zvE > 277825
        ? Math.floor(0.45 * zvE - 10200)
        : zvE > topZoneStart
          ? Math.floor(0.42 * zvE - 2100)
          : Math.floor(0.42 * zvE);

    tax = Math.max(tax, minEntryTax);
    tax = Math.min(tax, capTax);

    const deltaUp = 2 * (calculateESt32a((zvE + 100) * 1.25, grundfreibetrag).tax - calculateESt32a((zvE + 100) * 0.75, grundfreibetrag).tax);
    const estMarginal = Math.min(45, Math.max(14, ((deltaUp - 2 * (st1.tax - st2.tax)) / 100) * 100));

    return {
      lohnsteuerAnnual: Math.max(0, tax),
      taxableIncomeAnnual: zvE,
      marginalRatePct: estMarginal,
    };
  }

  // Class I, II, IV
  const res = calculateESt32a(zvE, grundfreibetrag);
  return {
    lohnsteuerAnnual: res.tax,
    taxableIncomeAnnual: zvE,
    marginalRatePct: res.marginalRate * 100,
  };
}

export function calculateBruttoNetto(
  input: CalculatorInput,
  overrideTaxClass?: TaxClass,
): CalculationResult {
  const taxClass = overrideTaxClass ?? input.taxClass;
  const safeGrossInput = Math.max(0, Number.isFinite(input.grossAmount) ? input.grossAmount : 0);
  const annualBaseGross = input.payPeriod === 'monthly' ? safeGrossInput * 12 : safeGrossInput;
  const bonusAnnual = Math.max(0, Number.isFinite(input.annualBonus) ? input.annualBonus : 0);
  const annualTotalGross = annualBaseGross + bonusAnnual;

  const bbgKvPv = Math.max(12000, input.bbgKvPvAnnual || 66150);
  const bbgRvAv = Math.max(12000, input.bbgRvAvAnnual || 96600);

  const annualBavRequested = Math.max(0, (input.monthlyPreTaxBav || 0) * 12);
  const bavTaxFreeAnnual = Math.min(annualBavRequested, bbgRvAv * 0.08);
  const bavSvFreeAnnual = Math.min(annualBavRequested, bbgRvAv * 0.04);

  const svGrossAnnual = Math.max(0, annualTotalGross - bavSvFreeAnnual);
  const taxGrossAnnual = Math.max(0, annualTotalGross - bavTaxFreeAnnual);

  const kvPvBasis = Math.min(svGrossAnnual, bbgKvPv);
  const rvAvBasis = Math.min(svGrossAnnual, bbgRvAv);

  const zusatzPct = Math.max(0, Math.min(8, input.kvZusatzbeitragPct || 0));
  const gkvEmployeeRatePct = (14.6 + zusatzPct) / 2;
  const gkvEmployerRatePct = gkvEmployeeRatePct;

  let kvEmployeeAnnual = 0;
  let kvEmployerAnnual = 0;

  if (input.healthInsuranceType === 'gkv') {
    kvEmployeeAnnual = kvPvBasis * (gkvEmployeeRatePct / 100);
    kvEmployerAnnual = kvPvBasis * (gkvEmployerRatePct / 100);
  } else {
    const pkvTotalAnnual = Math.max(0, (input.pkvMonthlyPremium || 0) * 12);
    const maxGkvEmployerAnnual = bbgKvPv * (gkvEmployerRatePct / 100);
    kvEmployerAnnual = input.pkvEmployerSubsidy ? Math.min(pkvTotalAnnual * 0.5, maxGkvEmployerAnnual) : 0;
    kvEmployeeAnnual = Math.max(0, pkvTotalAnnual - kvEmployerAnnual);
  }

  // Pflegeversicherung (PUEG 2025 base: 3.6% total)
  const isSaxony = input.bundesland === 'SN';
  const pvEmployerRatePct = isSaxony ? 1.3 : 1.8;
  let pvEmployeeRatePct = isSaxony ? 2.3 : 1.8;

  if (input.childrenCount === 0 && input.pflegeChildlessSurcharge) {
    pvEmployeeRatePct += 0.6;
  } else if (input.childrenCount >= 2) {
    const discountedChildren = Math.min(4, input.childrenCount - 1);
    pvEmployeeRatePct = Math.max(0.8, pvEmployeeRatePct - discountedChildren * 0.25);
  }

  const pvEmployeeAnnual = kvPvBasis * (pvEmployeeRatePct / 100);
  const pvEmployerAnnual = kvPvBasis * (pvEmployerRatePct / 100);

  // Rentenversicherung & Arbeitslosenversicherung
  const rvEmployeeRatePct = Math.max(0, (input.rvRateTotalPct || 18.6) / 2);
  const avEmployeeRatePct = Math.max(0, (input.avRateTotalPct || 2.6) / 2);

  const rvEmployeeAnnual = rvAvBasis * (rvEmployeeRatePct / 100);
  const rvEmployerAnnual = rvEmployeeAnnual;
  const avEmployeeAnnual = rvAvBasis * (avEmployeeRatePct / 100);
  const avEmployerAnnual = avEmployeeAnnual;

  const totalSocialAnnual = kvEmployeeAnnual + pvEmployeeAnnual + rvEmployeeAnnual + avEmployeeAnnual;

  // Vorsorgepauschale (§ 39b Abs. 2 S. 5 EStG)
  const minKvPvPauschale = Math.min(0.12 * taxGrossAnnual, taxClass === 'III' ? 3000 : 1900);
  const kvPvForVp =
    input.healthInsuranceType === 'gkv'
      ? kvEmployeeAnnual + pvEmployeeAnnual
      : Math.max(minKvPvPauschale, Math.min(kvEmployeeAnnual + pvEmployeeAnnual, bbgKvPv * 0.11));
  const vorsorgepauschaleAnnual = rvEmployeeAnnual + Math.max(minKvPvPauschale, kvPvForVp);

  const { lohnsteuerAnnual, taxableIncomeAnnual, marginalRatePct } = computeLohnsteuerForClass(
    taxGrossAnnual,
    taxClass,
    input.grundfreibetrag || 12096,
    input.childrenCount,
    vorsorgepauschaleAnnual,
  );

  // Child allowance effect for SolZ & Kirchensteuer (§ 51a EStG)
  let taxForSurcharges = lohnsteuerAnnual;
  if (input.childrenCount > 0 && taxClass !== 'V' && taxClass !== 'VI') {
    const childAllowancePerChild = taxClass === 'III' ? 9600 : 4800;
    const zvEWithChildren = Math.max(0, taxableIncomeAnnual - input.childrenCount * childAllowancePerChild);
    if (taxClass === 'III') {
      taxForSurcharges = calculateESt32a(zvEWithChildren / 2, input.grundfreibetrag || 12096).tax * 2;
    } else {
      taxForSurcharges = calculateESt32a(zvEWithChildren, input.grundfreibetrag || 12096).tax;
    }
  }

  // Solidaritätszuschlag (2025 Freigrenze: 19,950 single / 39,900 Class III)
  let solzAnnual = 0;
  if (input.solzEnabled) {
    const solzThreshold = taxClass === 'III' ? 39900 : 19950;
    if (taxForSurcharges > solzThreshold) {
      solzAnnual = Math.min(
        taxForSurcharges * 0.055,
        (taxForSurcharges - solzThreshold) * 0.119,
      );
    }
  }

  // Kirchensteuer (8% BW/BY, 9% others, or 0%)
  const churchRate = input.churchTax === '8' ? 0.08 : input.churchTax === '9' ? 0.09 : 0;
  const kirchensteuerAnnual = taxForSurcharges * churchRate;

  const totalTaxesAnnual = lohnsteuerAnnual + solzAnnual + kirchensteuerAnnual;
  const totalDeductionsAnnual = totalTaxesAnnual + totalSocialAnnual + annualBavRequested;
  const netPayAnnual = Math.max(0, annualTotalGross - totalDeductionsAnnual);
  const employerTotalAnnual = annualTotalGross + kvEmployerAnnual + pvEmployerAnnual + rvEmployerAnnual + avEmployerAnnual;

  const denom = annualTotalGross > 0 ? annualTotalGross : 1;

  return {
    taxClass,
    grossTotal: toPeriodAmounts(annualTotalGross),
    grossBase: toPeriodAmounts(annualBaseGross),
    bonusAnnual,
    preTaxBav: toPeriodAmounts(annualBavRequested),
    bavTaxFreeAnnual,
    bavSvFreeAnnual,
    taxableIncomeAnnual,
    lohnsteuer: toPeriodAmounts(lohnsteuerAnnual),
    solz: toPeriodAmounts(solzAnnual),
    kirchensteuer: toPeriodAmounts(kirchensteuerAnnual),
    totalTaxes: toPeriodAmounts(totalTaxesAnnual),
    kvEmployee: toPeriodAmounts(kvEmployeeAnnual),
    pvEmployee: toPeriodAmounts(pvEmployeeAnnual),
    rvEmployee: toPeriodAmounts(rvEmployeeAnnual),
    avEmployee: toPeriodAmounts(avEmployeeAnnual),
    totalSocialSecurity: toPeriodAmounts(totalSocialAnnual),
    totalDeductions: toPeriodAmounts(totalDeductionsAnnual),
    netPay: toPeriodAmounts(netPayAnnual),
    employerKv: kvEmployerAnnual,
    employerPv: pvEmployerAnnual,
    employerRv: rvEmployerAnnual,
    employerAv: avEmployerAnnual,
    employerTotalAnnual,
    effectiveTaxRatePct: (totalTaxesAnnual / denom) * 100,
    effectiveSocialRatePct: (totalSocialAnnual / denom) * 100,
    effectiveTotalDeductionPct: ((totalTaxesAnnual + totalSocialAnnual) / denom) * 100,
    marginalTaxRatePct: marginalRatePct,
  };
}

export function compareAllTaxClasses(
  input: CalculatorInput,
  currentResult: CalculationResult,
): TaxClassComparisonRow[] {
  return ALL_TAX_CLASSES.map((tc) => {
    const res = tc === input.taxClass ? currentResult : calculateBruttoNetto(input, tc);
    return {
      taxClass: tc,
      netMonthly: res.netPay.monthly,
      netAnnual: res.netPay.annual,
      deltaMonthly: res.netPay.monthly - currentResult.netPay.monthly,
      deltaAnnual: res.netPay.annual - currentResult.netPay.annual,
      taxesAnnual: res.totalTaxes.annual,
      socialAnnual: res.totalSocialSecurity.annual,
      effectiveDeductionPct: res.effectiveTotalDeductionPct,
      isCurrent: tc === input.taxClass,
    };
  });
}

export function formatCurrency(value: number, locale: string, decimals = 2): string {
  const safe = Number.isFinite(value) ? value : 0;
  const intlLocale = locale === 'de' ? 'de-DE' : locale === 'fr' ? 'fr-FR' : locale === 'es' ? 'es-ES' : 'en-US';
  return new Intl.NumberFormat(intlLocale, {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(safe);
}
