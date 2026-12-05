export type LocaleCode = 'en' | 'de' | 'es' | 'fr' | 'pt' | 'ar' | 'hi' | 'ru' | 'zh' | 'ja';

export const SUPPORTED_LOCALES: { code: LocaleCode; name: string; nativeName: string; dir: 'ltr' | 'rtl' }[] = [
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr' },
  { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', dir: 'ltr' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', dir: 'ltr' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', dir: 'ltr' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', dir: 'ltr' },
];

export interface FaqItem {
  q: string;
  a: string;
}

export interface TranslationDict {
  seoTitle: string;
  seoDescription: string;
  navCalculator: string;
  navComparator: string;
  navGuide: string;
  navFaq: string;
  heroTitle: string;
  heroSubtitle: string;
  privacyLine: string;
  presetsLabel: string;
  presetSingleMunich: string;
  presetMarriedSwitch: string;
  presetBerlinExpat: string;
  presetSideJob: string;
  inputSectionTitle: string;
  grossLabel: string;
  payPeriodLabel: string;
  monthly: string;
  annual: string;
  biweekly: string;
  weekly: string;
  taxClassLabel: string;
  taxClassDescriptions: Record<'I' | 'II' | 'III' | 'IV' | 'V' | 'VI', string>;
  bundeslandLabel: string;
  churchTaxLabel: string;
  churchNone: string;
  church8: string;
  church9: string;
  healthInsuranceLabel: string;
  gkvLabel: string;
  pkvLabel: string;
  zusatzbeitragLabel: string;
  pkvMonthlyLabel: string;
  pkvEmployerSubsidyLabel: string;
  childrenCountLabel: string;
  pflegeChildlessLabel: string;
  bavLabel: string;
  annualBonusLabel: string;
  advancedParamsToggle: string;
  grundfreibetragLabel: string;
  rvRateLabel: string;
  avRateLabel: string;
  bbgKvPvLabel: string;
  bbgRvAvLabel: string;
  solzToggleLabel: string;
  notesLabel: string;
  notesPlaceholder: string;
  kpiNetMonthly: string;
  kpiNetAnnual: string;
  kpiTotalTaxes: string;
  kpiTotalSocial: string;
  kpiEmployerCost: string;
  kpiEffectiveRate: string;
  breakdownTitle: string;
  colItem: string;
  colMonthly: string;
  colAnnual: string;
  colShare: string;
  rowGrossTotal: string;
  rowBavPreTax: string;
  rowLohnsteuer: string;
  rowSolz: string;
  rowKirchensteuer: string;
  rowKv: string;
  rowPv: string;
  rowRv: string;
  rowAv: string;
  rowTotalDeductions: string;
  rowNetPay: string;
  periodEquivalentsTitle: string;
  chartBreakdownTitle: string;
  chartTaxClassTitle: string;
  schematicTitle: string;
  schematicDesc: string;
  schematicGross: string;
  schematicBav: string;
  schematicSocial: string;
  schematicTaxes: string;
  schematicNet: string;
  comparatorTitle: string;
  comparatorSubtitle: string;
  colClass: string;
  colNetMonthly: string;
  colNetAnnual: string;
  colDiffMonthly: string;
  colDiffAnnual: string;
  colTotalDeductionPct: string;
  colAction: string;
  currentBadge: string;
  applyClassBtn: string;
  actionsExportJson: string;
  actionsImportJson: string;
  actionsExportCsv: string;
  actionsCopyLink: string;
  actionsCopied: string;
  actionsShareWhatsApp: string;
  actionsPrint: string;
  actionsReset: string;
  importError: string;
  importSuccess: string;
  guideTitle: string;
  guideSec1Title: string;
  guideSec1Body: string;
  guideSec2Title: string;
  guideSec2Body: string;
  guideSec3Title: string;
  guideSec3Body: string;
  faqTitle: string;
  faqs: FaqItem[];
  disclaimerText: string;
  footerNote: string;
}

const EN_DICT: TranslationDict = {
  seoTitle: 'BruttoNettoCue — German Brutto-Netto & Steuerklassen I–VI Calculator',
  seoDescription:
    'Calculate German net salary (Brutto-Netto), Steuerklassen I–VI switches, Lohnsteuer, SolZ, Kirchensteuer, and GKV/PKV social contributions 100% locally in your browser.',
  navCalculator: 'Calculator',
  navComparator: 'Class Switch',
  navGuide: 'Tax Guide',
  navFaq: 'FAQ',
  heroTitle: 'German Brutto-Netto & Steuerklassen I–VI Calculator',
  heroSubtitle:
    'Deterministic gross-to-net payroll modeling with progressive Lohnsteuer, Grundfreibetrag, GKV/PKV & Zusatzbeitrag, Pflegeversicherung, SolZ, Kirchensteuer, and instant Steuerklasse switch comparisons.',
  privacyLine: 'Zero-upload client-side calculation · No Steuer-ID, IBAN, or personal identifiers required',
  presetsLabel: 'Quick scenarios',
  presetSingleMunich: 'Single Munich €68,000 (Class I · BY 8%)',
  presetMarriedSwitch: 'Married Switch €85,000 (Class III · 1 Child)',
  presetBerlinExpat: 'Berlin Expat €78,000 (Class I · No Church Tax)',
  presetSideJob: 'Second Job €24,000 (Class VI)',
  inputSectionTitle: 'Salary & Tax Profile',
  grossLabel: 'Gross Salary (Brutto)',
  payPeriodLabel: 'Input Period',
  monthly: 'Monthly',
  annual: 'Annual',
  biweekly: 'Biweekly (26/yr)',
  weekly: 'Weekly (52/yr)',
  taxClassLabel: 'Steuerklasse (I–VI)',
  taxClassDescriptions: {
    I: 'Single / divorced / separated',
    II: 'Single parent (Entlastungsbetrag)',
    III: 'Married — higher earner (paired with V)',
    IV: 'Married — equal incomes (IV/IV)',
    V: 'Married — lower earner (paired with III)',
    VI: 'Second / parallel employment',
  },
  bundeslandLabel: 'Federal State (Bundesland)',
  churchTaxLabel: 'Kirchensteuer (Church Tax)',
  churchNone: 'None (0%)',
  church8: '8% (Bavaria / Baden-Württemberg)',
  church9: '9% (Other Federal States)',
  healthInsuranceLabel: 'Health Insurance (KV)',
  gkvLabel: 'Public (GKV)',
  pkvLabel: 'Private (PKV)',
  zusatzbeitragLabel: 'GKV Zusatzbeitrag (%)',
  pkvMonthlyLabel: 'PKV Total Monthly Premium (€)',
  pkvEmployerSubsidyLabel: 'Include 50% employer PKV subsidy (up to GKV cap)',
  childrenCountLabel: 'Children (PV & KiSt/SolZ)',
  pflegeChildlessLabel: 'Childless PV surcharge (+0.6% employee)',
  bavLabel: 'Pre-tax bAV Pension (€/mo)',
  annualBonusLabel: 'Annual Bonus / 13th Month (€/yr)',
  advancedParamsToggle: 'Statutory Parameters & Contribution Ceilings (BBG)',
  grundfreibetragLabel: 'Annual Grundfreibetrag (€)',
  rvRateLabel: 'Pension RV Total (%)',
  avRateLabel: 'Unemployment AV Total (%)',
  bbgKvPvLabel: 'BBG Health/Care Annual (€)',
  bbgRvAvLabel: 'BBG Pension/Unempl. Annual (€)',
  solzToggleLabel: 'Apply Solidaritätszuschlag (SolZ)',
  notesLabel: 'Local Scenario Notes (no personal IDs)',
  notesPlaceholder: 'Optional offer comparison, relocation notes, or bAV assumption...',
  kpiNetMonthly: 'Net Pay Monthly',
  kpiNetAnnual: 'Net Pay Annual',
  kpiTotalTaxes: 'Income Tax & Surcharges',
  kpiTotalSocial: 'Social Contributions',
  kpiEmployerCost: 'Total Employer Cost (Annual)',
  kpiEffectiveRate: 'Total Deduction Ratio',
  breakdownTitle: 'Detailed Payroll Breakdown',
  colItem: 'Component',
  colMonthly: 'Monthly',
  colAnnual: 'Annual',
  colShare: 'Share of Gross',
  rowGrossTotal: 'Gross Salary (incl. Bonus)',
  rowBavPreTax: 'Pre-tax bAV Deduction',
  rowLohnsteuer: 'Lohnsteuer (Income Tax)',
  rowSolz: 'Solidaritätszuschlag (SolZ)',
  rowKirchensteuer: 'Kirchensteuer (Church Tax)',
  rowKv: 'Krankenversicherung (Health)',
  rowPv: 'Pflegeversicherung (Long-term Care)',
  rowRv: 'Rentenversicherung (Pension)',
  rowAv: 'Arbeitslosenversicherung (Unemployment)',
  rowTotalDeductions: 'Total Taxes, Social & bAV',
  rowNetPay: 'Net Take-Home Pay (Netto)',
  periodEquivalentsTitle: 'Net Pay Equivalents',
  chartBreakdownTitle: 'Gross-to-Net Distribution',
  chartTaxClassTitle: 'Net Monthly Pay Across Steuerklassen I–VI',
  schematicTitle: 'BruttoNettoCue Calculation Architecture',
  schematicDesc: 'Visual flow from gross compensation through statutory ceilings, pre-tax allowances, social insurance, and progressive income tax to net take-home pay.',
  schematicGross: 'Brutto + Bonus',
  schematicBav: 'Pre-tax bAV (§ 3 Nr. 63)',
  schematicSocial: 'Sozialabgaben (KV · PV · RV · AV)',
  schematicTaxes: 'Lohnsteuer (I–VI) + SolZ + KiSt',
  schematicNet: 'Netto Pay',
  comparatorTitle: 'Steuerklassen Switch Comparator (Wechsel-Vergleich)',
  comparatorSubtitle: 'Compare how switching from your current Steuerklasse changes monthly and annual net pay for the exact same gross salary.',
  colClass: 'Class',
  colNetMonthly: 'Net / Month',
  colNetAnnual: 'Net / Year',
  colDiffMonthly: 'Δ / Month',
  colDiffAnnual: 'Δ / Year',
  colTotalDeductionPct: 'Deductions %',
  colAction: 'Switch',
  currentBadge: 'Active',
  applyClassBtn: 'Apply',
  actionsExportJson: 'Export JSON',
  actionsImportJson: 'Import JSON',
  actionsExportCsv: 'Export CSV',
  actionsCopyLink: 'Copy Share Link',
  actionsCopied: 'Link Copied',
  actionsShareWhatsApp: 'Share WhatsApp',
  actionsPrint: 'Print Report',
  actionsReset: 'Reset',
  importError: 'Invalid JSON configuration file.',
  importSuccess: 'Scenario imported successfully.',
  guideTitle: 'How German Brutto-Netto, Steuerklassen I–VI, and Social Security Work',
  guideSec1Title: '1. Steuerklassen (I–VI), Lohnsteuer & the Grundfreibetrag',
  guideSec1Body:
    'Germany uses six payroll tax classes (Steuerklassen I to VI) to determine monthly Lohnsteuer withholding. Class I applies to single employees; Class II adds the single-parent relief allowance (Entlastungsbetrag für Alleinerziehende); Class III and Class V form a married couple combination where the higher earner chooses III (doubled basic allowance) and the lower earner chooses V (taxed from the first euro without Grundfreibetrag); Class IV treats both spouses equally; and Class VI covers second jobs without allowances. The Grundfreibetrag (tax-free subsistence minimum, €12,096 in 2025) and progressive tariff zones (§ 32a EStG) ensure higher earnings face higher marginal rates (14% up to 42% and 45%). Monthly Lohnsteuer is a prepayment reconciled in your annual Einkommensteuererklärung.',
  guideSec2Title: '2. Social Contributions (GKV/PKV, PV, RV, AV), SolZ & Kirchensteuer',
  guideSec2Body:
    'Statutory social insurance is split between employee and employer up to annual contribution ceilings (Beitragsbemessungsgrenzen: BBG). Public health insurance (GKV) combines the 14.6% general rate plus each insurer’s Zusatzbeitrag (split 50/50), while private health insurance (PKV) uses an age-based premium with an employer subsidy capped at the GKV maximum. Long-term care (Pflegeversicherung, 3.6% base) adds a +0.6% employee surcharge for childless adults aged 23+ and lowers employee rates for parents with two or more children under 25 (with a special employer/employee split in Saxony). Pension (RV, 18.6% total) and unemployment (AV, 2.6% total) are split equally. Solidaritätszuschlag (5.5% of Lohnsteuer) only applies above the €19,950 single / €39,900 married tax threshold, and Kirchensteuer is 8% in Bavaria and Baden-Württemberg or 9% in other federal states if registered with a participating church.',
  guideSec3Title: '3. Evaluating a Steuerklasse Switch & Pre-Tax bAV Deductions',
  guideSec3Body:
    'Switching Steuerklasse (Steuerklassenwechsel)—for example from IV to III after marriage or from I to II as a single parent—immediately changes monthly cash flow without altering your combined annual tax liability after filing a joint return. When one partner earns roughly 60% or more of household income, III/V boosts monthly net liquidity, whereas IV/IV avoids unexpected back taxes (Nachzahlung) at year-end. Adding occupational pension contributions (betriebliche Altersvorsorge, bAV via Entgeltumwandlung) reduces taxable gross up to 8% of the pension ceiling and social-security gross up to 4%, lowering both taxes and social deductions simultaneously.',
  faqTitle: 'Frequently Asked Questions (German Payroll & Tax Classes)',
  faqs: [
    {
      q: 'Does switching from Steuerklasse IV/IV to III/V reduce my total annual income tax?',
      a: 'No. Steuerklassen only control monthly payroll withholding (Lohnsteuer-Vorauszahlung). When married couples file a joint annual tax return (Zusammenveranlagung), the Finanzamt recalculates total annual tax using the Ehegattensplitting tariff regardless of whether you used III/V or IV/IV. Class III/V increases monthly net liquidity when incomes differ substantially, but often creates a mandatory filing obligation and possible year-end settlement.',
    },
    {
      q: 'What happens when my gross salary exceeds the Beitragsbemessungsgrenzen (BBG)?',
      a: 'Social security contributions are capped at the annual BBG ceilings (€66,150 for health/long-term care and €96,600 for pension/unemployment in 2025). Income above these thresholds incurs no additional GKV, PV, RV, or AV deductions—only progressive Lohnsteuer (and SolZ/KiSt where applicable).',
    },
    {
      q: 'How does the GKV Zusatzbeitrag affect my net salary?',
      a: 'Each public health insurer (Krankenkasse) sets an individual Zusatzbeitrag percentage on top of the 14.6% base rate. Because employer and employee share it 50/50, a 0.6% increase in Zusatzbeitrag only costs you 0.3% of your gross pay up to the health insurance ceiling.',
    },
    {
      q: 'When do I pay Solidaritätszuschlag (SolZ) and Kirchensteuer?',
      a: 'Most employees pay €0 Solidaritätszuschlag because the exemption threshold (Freigrenze) sits at €19,950 annual Lohnsteuer for singles (€39,900 in Class III). Kirchensteuer (8% in BY/BW, 9% elsewhere) is only deducted if you are officially registered as a member of an eligible religious community in Germany.',
    },
  ],
  disclaimerText:
    '100% client-side German Brutto-Netto & Steuerklassen (I–VI) calculator modeling monthly and annual net pay, Lohnsteuer/Einkommensteuer with Grundfreibetrag, Krankenversicherung (with configurable Zusatzbeitrag), Pflegeversicherung, Rentenversicherung, Arbeitslosenversicherung, Solidaritätszuschlag, optional Kirchensteuer, and Steuerklasse switch comparisons with bilingual DE/EN focus. Educational and salary-planning utility only — German tax zones, social security contribution ceilings (Beitragsbemessungsgrenzen), Zusatzbeitrag rates, child factors, and church tax rules depend on annual legislation and personal tax profiles; verify exact payroll figures with a Steuerberater or HR/payroll office. Never enter Steuer-ID, social security numbers, real names, exact addresses, IBAN/bank details, or login credentials. All scenarios, notes, and shared links run locally in your browser without a backend or AI API calls.',
  footerNote: 'BruttoNettoCue · Deterministic Client-Side German Payroll Modeling',
};

const DE_DICT: TranslationDict = {
  seoTitle: 'BruttoNettoCue — Brutto-Netto-Rechner & Steuerklassen I–VI Vergleich',
  seoDescription:
    'Deutschen Nettolohn (Brutto-Netto), Steuerklassenwechsel (I–VI), Lohnsteuer, SolZ, Kirchensteuer und GKV/PKV-Sozialabgaben 100 % lokal im Browser berechnen.',
  navCalculator: 'Rechner',
  navComparator: 'Klassenwechsel',
  navGuide: 'Ratgeber',
  navFaq: 'FAQ',
  heroTitle: 'Brutto-Netto-Rechner & Steuerklassen I–VI Vergleich',
  heroSubtitle:
    'Deterministische Gehaltsberechnung mit progressiver Lohnsteuer, Grundfreibetrag, GKV/PKV & Zusatzbeitrag, Pflegeversicherung, SolZ, Kirchensteuer und Echtzeit-Steuerklassenwechsel.',
  privacyLine: '100 % lokal im Browser · Keine Eingabe von Steuer-ID, SV-Nummer, Namen oder IBAN',
  presetsLabel: 'Schnell-Szenarien',
  presetSingleMunich: 'Single München 68.000 € (Kl. I · BY 8 %)',
  presetMarriedSwitch: 'Verheiratet Wechsel 85.000 € (Kl. III · 1 Kind)',
  presetBerlinExpat: 'Berlin ohne Kirche 78.000 € (Kl. I)',
  presetSideJob: 'Zweitjob 24.000 € (Kl. VI)',
  inputSectionTitle: 'Gehalt & Steuerprofil',
  grossLabel: 'Bruttogehalt',
  payPeriodLabel: 'Zeitraum',
  monthly: 'Monatlich',
  annual: 'Jährlich',
  biweekly: '14-tägig (26/J.)',
  weekly: 'Wöchentlich (52/J.)',
  taxClassLabel: 'Steuerklasse (I–VI)',
  taxClassDescriptions: {
    I: 'Ledig / geschieden / dauernd getrennt',
    II: 'Alleinerziehend (Entlastungsbetrag)',
    III: 'Verheiratet — höheres Einkommen (mit V)',
    IV: 'Verheiratet — ähnliches Einkommen (IV/IV)',
    V: 'Verheiratet — geringeres Einkommen (mit III)',
    VI: 'Zweit- oder Nebenbeschäftigung',
  },
  bundeslandLabel: 'Bundesland',
  churchTaxLabel: 'Kirchensteuer',
  churchNone: 'Keine (0 %)',
  church8: '8 % (Bayern / Baden-Württemberg)',
  church9: '9 % (Übrige Bundesländer)',
  healthInsuranceLabel: 'Krankenversicherung',
  gkvLabel: 'Gesetzlich (GKV)',
  pkvLabel: 'Privat (PKV)',
  zusatzbeitragLabel: 'GKV-Zusatzbeitrag (%)',
  pkvMonthlyLabel: 'PKV-Monatsbeitrag gesamt (€)',
  pkvEmployerSubsidyLabel: '50 % Arbeitgeberzuschuss (bis GKV-Höchstbetrag)',
  childrenCountLabel: 'Kinder (PV & KiSt/SolZ)',
  pflegeChildlessLabel: 'Beitragszuschlag für Kinderlose (+0,6 % AN)',
  bavLabel: 'Entgeltumwandlung bAV (€/Monat)',
  annualBonusLabel: 'Jährlicher Bonus / 13. Gehalt (€/Jahr)',
  advancedParamsToggle: 'Rechengrößen & Beitragsbemessungsgrenzen (BBG)',
  grundfreibetragLabel: 'Jährlicher Grundfreibetrag (€)',
  rvRateLabel: 'Rentenversicherung Gesamt (%)',
  avRateLabel: 'Arbeitslosenversicherung Gesamt (%)',
  bbgKvPvLabel: 'BBG KV/PV jährlich (€)',
  bbgRvAvLabel: 'BBG RV/AV jährlich (€)',
  solzToggleLabel: 'Solidaritätszuschlag (SolZ) berücksichtigen',
  notesLabel: 'Lokale Notizen zum Szenario (ohne Ausweisdaten)',
  notesPlaceholder: 'Optionale Notizen zu Gehaltsangebot, Wechsel oder bAV...',
  kpiNetMonthly: 'Netto monatlich',
  kpiNetAnnual: 'Netto jährlich',
  kpiTotalTaxes: 'Lohnsteuer & Zuschläge',
  kpiTotalSocial: 'Sozialabgaben (AN)',
  kpiEmployerCost: 'Arbeitgeber-Brutto (Jahr)',
  kpiEffectiveRate: 'Abgabenquote gesamt',
  breakdownTitle: 'Detaillierte Gehaltsabrechnung',
  colItem: 'Position',
  colMonthly: 'Monatlich',
  colAnnual: 'Jährlich',
  colShare: 'Anteil Brutto',
  rowGrossTotal: 'Bruttogehalt (inkl. Bonus)',
  rowBavPreTax: 'Abzug bAV (Entgeltumwandlung)',
  rowLohnsteuer: 'Lohnsteuer',
  rowSolz: 'Solidaritätszuschlag (SolZ)',
  rowKirchensteuer: 'Kirchensteuer',
  rowKv: 'Krankenversicherung (KV)',
  rowPv: 'Pflegeversicherung (PV)',
  rowRv: 'Rentenversicherung (RV)',
  rowAv: 'Arbeitslosenversicherung (AV)',
  rowTotalDeductions: 'Abzüge gesamt (Steuern, SV, bAV)',
  rowNetPay: 'Nettolohn (Auszahlung)',
  periodEquivalentsTitle: 'Netto-Äquivalente',
  chartBreakdownTitle: 'Verteilung von Brutto zu Netto',
  chartTaxClassTitle: 'Monatliches Netto nach Steuerklasse I–VI',
  schematicTitle: 'BruttoNettoCue Berechnungslogik',
  schematicDesc: 'Schematischer Ablauf vom Bruttogehalt über bAV-Freibeträge, Sozialversicherung (BBG) und Lohnsteuerklasse zum Auszahlungsbetrag.',
  schematicGross: 'Brutto + Bonus',
  schematicBav: 'bAV (§ 3 Nr. 63 EStG)',
  schematicSocial: 'Sozialabgaben (KV · PV · RV · AV)',
  schematicTaxes: 'Lohnsteuer (I–VI) + SolZ + KiSt',
  schematicNet: 'Nettolohn',
  comparatorTitle: 'Steuerklassen-Wechsel-Vergleich',
  comparatorSubtitle: 'Vergleichen Sie direkt, wie sich ein Wechsel Ihrer Steuerklasse auf das monatliche und jährliche Netto bei gleichem Brutto auswirkt.',
  colClass: 'Klasse',
  colNetMonthly: 'Netto / Monat',
  colNetAnnual: 'Netto / Jahr',
  colDiffMonthly: 'Δ / Monat',
  colDiffAnnual: 'Δ / Jahr',
  colTotalDeductionPct: 'Abzüge %',
  colAction: 'Aktion',
  currentBadge: 'Aktiv',
  applyClassBtn: 'Übernehmen',
  actionsExportJson: 'JSON exportieren',
  actionsImportJson: 'JSON importieren',
  actionsExportCsv: 'CSV exportieren',
  actionsCopyLink: 'Link kopieren',
  actionsCopied: 'Kopiert',
  actionsShareWhatsApp: 'WhatsApp',
  actionsPrint: 'Drucken',
  actionsReset: 'Zurücksetzen',
  importError: 'Ungültige JSON-Konfigurationsdatei.',
  importSuccess: 'Szenario erfolgreich importiert.',
  guideTitle: 'So funktionieren Brutto-Netto, Steuerklassen I–VI und Sozialabgaben in Deutschland',
  guideSec1Title: '1. Steuerklassen (I bis VI), Lohnsteuer und Grundfreibetrag',
  guideSec1Body:
    'In Deutschland bestimmen die sechs Lohnsteuerklassen (I–VI) die monatliche Steuervorauszahlung. Klasse I gilt für Ledige und Geschiedene; Klasse II berücksichtigt den Entlastungsbetrag für Alleinerziehende; die Kombination III/V eignet sich für Ehepaare oder eingetragene Lebenspartnerschaften mit deutlichem Einkommensunterschied (doppelter Grundfreibetrag in III, Besteuerung ab dem ersten Euro in V); Klasse IV/IV behandelt beide Partner identisch; Klasse VI greift bei Zweitjobs ohne Freibeträge. Der Grundfreibetrag (12.096 € im Jahr 2025) schützt das Existenzminimum vor Einkommensteuer, darüber greift der progressive Tarif nach § 32a EStG (14 % bis 42 % bzw. 45 % Reichensteuer).',
  guideSec2Title: '2. Sozialabgaben (KV, PV, RV, AV), Solidaritätszuschlag und Kirchensteuer',
  guideSec2Body:
    'Die gesetzlichen Sozialversicherungsbeiträge werden grundsätzlich je zur Hälfte von Arbeitnehmer und Arbeitgeber getragen – begrenzt durch die Beitragsbemessungsgrenzen (BBG). In der GKV teilen sich beide Seiten den allgemeinen Satz (14,6 %) sowie den kassenindividuellen Zusatzbeitrag. In der PKV gewährt der Arbeitgeber bis zu 50 % Zuschuss, maximal jedoch den GKV-Höchstzuschuss. Bei der Pflegeversicherung (Basissatz 3,6 %) zahlen Kinderlose ab 23 Jahren einen alleinigen Zuschlag von 0,6 %, während Eltern mit mehreren Kindern unter 25 Jahren Abschläge erhalten (Sonderaufteilung in Sachsen beachten). Solidaritätszuschlag (5,5 %) fällt erst oberhalb der Freigrenze (19.950 € LSt bzw. 39.900 € in Kl. III) an; Kirchensteuer beträgt 8 % in Bayern/Baden-Württemberg und 9 % in den übrigen Bundesländern.',
  guideSec3Title: '3. Steuerklassenwechsel und betriebliche Altersvorsorge (bAV) bewerten',
  guideSec3Body:
    'Ein Steuerklassenwechsel – etwa von IV auf III nach der Heirat oder von I auf II – verändert sofort das monatliche Nettoeinkommen, ohne die endgültige Jahressteuerschuld bei gemeinsamer Veranlagung zu ändern. Eine Entgeltumwandlung in die betriebliche Altersvorsorge (bAV) mindert das steuerpflichtige Brutto bis 8 % der BBG RV und das sozialversicherungspflichtige Brutto bis 4 %, wodurch gleichzeitig Steuern und Sozialabgaben sinken.',
  faqTitle: 'Häufige Fragen zum Brutto-Netto-Rechner',
  faqs: [
    {
      q: 'Spart man mit Steuerklasse III/V dauerhaft Steuern gegenüber IV/IV?',
      a: 'Nein. Die Steuerklasse steuert nur den monatlichen Lohnsteuerabzug. Bei der gemeinsamen Einkommensteuererklärung berechnet das Finanzamt für beide Kombinationen exakt dieselbe Jahressteuer nach dem Splittingtarif. III/V erhöht jedoch das monatliche Netto des Hauptverdieners und führt häufig zu einer Pflichtveranlagung.',
    },
    {
      q: 'Was passiert oberhalb der Beitragsbemessungsgrenze (BBG)?',
      a: 'Gehaltsanteile oberhalb der BBG KV/PV (2025: 66.150 €) bzw. BBG RV/AV (2025: 96.600 €) sind sozialabgabenfrei. Auf diesen Teil fallen nur noch Einkommensteuer sowie ggf. SolZ und Kirchensteuer an.',
    },
    {
      q: 'Wie wirkt sich der Krankenkassen-Zusatzbeitrag aus?',
      a: 'Der Zusatzbeitrag wird paritätisch zwischen Arbeitgeber und Arbeitnehmer geteilt. Steigt der Zusatzbeitrag um 0,6 Prozentpunkte, beträgt die Mehrbelastung für den Arbeitnehmer effektiv 0,3 % des beitragspflichtigen Bruttos.',
    },
    {
      q: 'Wann fällt der Solidaritätszuschlag weg?',
      a: 'Seit der Anhebung der Freigrenze zahlen rund 90 % der Lohnsteuerpflichtigen keinen SolZ mehr. Erst ab 19.950 € jährlicher Lohnsteuer (39.900 € in Klasse III) greift zunächst die Milderungszone.',
    },
  ],
  disclaimerText:
    '100% client-side German Brutto-Netto & Steuerklassen (I–VI) calculator modeling monthly and annual net pay, Lohnsteuer/Einkommensteuer with Grundfreibetrag, Krankenversicherung (with configurable Zusatzbeitrag), Pflegeversicherung, Rentenversicherung, Arbeitslosenversicherung, Solidaritätszuschlag, optional Kirchensteuer, and Steuerklasse switch comparisons with bilingual DE/EN focus. Educational and salary-planning utility only — German tax zones, social security contribution ceilings (Beitragsbemessungsgrenzen), Zusatzbeitrag rates, child factors, and church tax rules depend on annual legislation and personal tax profiles; verify exact payroll figures with a Steuerberater or HR/payroll office. Never enter Steuer-ID, social security numbers, real names, exact addresses, IBAN/bank details, or login credentials. All scenarios, notes, and shared links run locally in your browser without a backend or AI API calls.',
  footerNote: 'BruttoNettoCue · Deterministischer Client-Side Gehaltsrechner',
};

function makeLocalizedDict(overrides: Partial<TranslationDict>): TranslationDict {
  return { ...EN_DICT, ...overrides };
}

export const TRANSLATIONS: Record<LocaleCode, TranslationDict> = {
  en: EN_DICT,
  de: DE_DICT,
  es: makeLocalizedDict({
    seoTitle: 'BruttoNettoCue — Calculadora Brutto-Netto Alemania y Steuerklassen I–VI',
    seoDescription:
      'Calcula tu salario neto en Alemania (Brutto-Netto), cambio de Steuerklasse (I–VI), Lohnsteuer, SolZ, Kirchensteuer y cotizaciones GKV/PKV 100 % en tu navegador.',
    navCalculator: 'Calculadora',
    navComparator: 'Cambio Clase',
    navGuide: 'Guía Fiscal',
    navFaq: 'Preguntas',
    heroTitle: 'Calculadora Brutto-Netto Alemania y Steuerklassen I–VI',
    heroSubtitle:
      'Simulación determinista de salario neto alemán con Lohnsteuer progresivo, Grundfreibetrag, GKV/PKV y Zusatzbeitrag, Pflegeversicherung, SolZ, Kirchensteuer y comparador de cambio de clase fiscal.',
    privacyLine: '100 % en el navegador · Sin subir datos ni pedir Steuer-ID, IBAN o datos personales',
    presetsLabel: 'Escenarios rápidos',
    inputSectionTitle: 'Salario y Perfil Fiscal',
    grossLabel: 'Salario Bruto (Brutto)',
    payPeriodLabel: 'Periodo',
    monthly: 'Mensual',
    annual: 'Anual',
    biweekly: 'Quincenal (26/año)',
    weekly: 'Semanal (52/año)',
    taxClassLabel: 'Steuerklasse (I–VI)',
    bundeslandLabel: 'Estado federado (Bundesland)',
    churchTaxLabel: 'Kirchensteuer (Impuesto eclesiástico)',
    healthInsuranceLabel: 'Seguro médico (KV)',
    gkvLabel: 'Público (GKV)',
    pkvLabel: 'Privado (PKV)',
    childrenCountLabel: 'Hijos (PV y KiSt/SolZ)',
    bavLabel: 'Aportación bAV pre-impuestos (€/mes)',
    annualBonusLabel: 'Bonus anual / paga extra (€/año)',
    kpiNetMonthly: 'Neto Mensual',
    kpiNetAnnual: 'Neto Anual',
    kpiTotalTaxes: 'Impuestos y Recargos',
    kpiTotalSocial: 'Cotizaciones Sociales',
    kpiEmployerCost: 'Coste Total Empresa (Anual)',
    kpiEffectiveRate: 'Retención Total',
    breakdownTitle: 'Desglose Detallado de Nómina',
    comparatorTitle: 'Comparador de Cambio de Steuerklasse',
    comparatorSubtitle: 'Compara en tiempo real cuánto varía tu salario neto mensual y anual al cambiar de clase fiscal.',
    applyClassBtn: 'Aplicar',
    currentBadge: 'Activa',
    actionsExportJson: 'Exportar JSON',
    actionsImportJson: 'Importar JSON',
    actionsExportCsv: 'Exportar CSV',
    actionsCopyLink: 'Copiar enlace',
    actionsCopied: 'Enlace copiado',
    actionsShareWhatsApp: 'WhatsApp',
    actionsPrint: 'Imprimir',
    actionsReset: 'Restablecer',
    guideTitle: 'Cómo funcionan el Brutto-Netto, las Steuerklassen I–VI y las cotizaciones en Alemania',
    faqTitle: 'Preguntas frecuentes sobre nómina alemana',
  }),
  fr: makeLocalizedDict({
    seoTitle: 'BruttoNettoCue — Calculateur Salaire Brut-Net Allemagne & Steuerklassen I–VI',
    seoDescription:
      'Calculez votre salaire net en Allemagne (Brutto-Netto), changements de Steuerklasse I–VI, Lohnsteuer, SolZ, Kirchensteuer et cotisations sociales 100 % localement.',
    navCalculator: 'Calculateur',
    navComparator: 'Comparateur',
    navGuide: 'Guide Fiscal',
    navFaq: 'FAQ',
    heroTitle: 'Calculateur Brutto-Netto Allemagne & Steuerklassen I–VI',
    heroSubtitle:
      'Modélisation déterministe du salaire net allemand : Lohnsteuer progressif, Grundfreibetrag, GKV/PKV avec Zusatzbeitrag, Pflegeversicherung, SolZ, Kirchensteuer et comparaison de classes fiscales.',
    privacyLine: '100 % côté client · Aucune Steuer-ID, IBAN ou donnée personnelle requise',
    presetsLabel: 'Scénarios rapides',
    inputSectionTitle: 'Salaire et Profil Fiscal',
    grossLabel: 'Salaire Brut (Brutto)',
    payPeriodLabel: 'Période',
    monthly: 'Mensuel',
    annual: 'Annuel',
    kpiNetMonthly: 'Net Mensuel',
    kpiNetAnnual: 'Net Annuel',
    kpiTotalTaxes: 'Impôts & Majorations',
    kpiTotalSocial: 'Cotisations Sociales',
    breakdownTitle: 'Détail de la Fiche de Paie',
    comparatorTitle: 'Comparateur de Changement de Steuerklasse',
    applyClassBtn: 'Appliquer',
    currentBadge: 'Active',
    actionsExportJson: 'Exporter JSON',
    actionsImportJson: 'Importer JSON',
    actionsExportCsv: 'Exporter CSV',
    actionsCopyLink: 'Copier le lien',
    actionsCopied: 'Lien copié',
    actionsShareWhatsApp: 'WhatsApp',
    actionsPrint: 'Imprimer',
    actionsReset: 'Réinitialiser',
  }),
  pt: makeLocalizedDict({
    seoTitle: 'BruttoNettoCue — Calculadora Brutto-Netto Alemanha e Steuerklassen I–VI',
    seoDescription:
      'Calcule o salário líquido na Alemanha (Brutto-Netto), mudança de Steuerklasse I–VI, Lohnsteuer, SolZ, Kirchensteuer e contribuições GKV/PKV 100% no navegador.',
    navCalculator: 'Calculadora',
    navComparator: 'Comparador',
    navGuide: 'Guia Fiscal',
    navFaq: 'FAQ',
    heroTitle: 'Calculadora Brutto-Netto Alemanha e Steuerklassen I–VI',
    heroSubtitle:
      'Simulação determinística de salário líquido alemão com Lohnsteuer progressivo, Grundfreibetrag, GKV/PKV, Zusatzbeitrag, SolZ, Kirchensteuer e comparador de classes fiscais.',
    privacyLine: '100% no navegador · Sem envio de dados nem Steuer-ID ou IBAN',
    presetsLabel: 'Cenários rápidos',
    grossLabel: 'Salário Bruto (Brutto)',
    monthly: 'Mensal',
    annual: 'Anual',
    kpiNetMonthly: 'Líquido Mensal',
    kpiNetAnnual: 'Líquido Anual',
    comparatorTitle: 'Comparador de Mudança de Steuerklasse',
    applyClassBtn: 'Aplicar',
    currentBadge: 'Ativa',
    actionsExportJson: 'Exportar JSON',
    actionsImportJson: 'Importar JSON',
    actionsExportCsv: 'Exportar CSV',
    actionsCopyLink: 'Copiar link',
    actionsCopied: 'Link copiado',
    actionsPrint: 'Imprimir',
    actionsReset: 'Redefinir',
  }),
  ar: makeLocalizedDict({
    seoTitle: 'BruttoNettoCue — حاسبة الراتب الصافي في ألمانيا وفئات الضريبة I–VI',
    seoDescription:
      'احسب صافي الراتب في ألمانيا (Brutto-Netto) وقارن بين فئات الضريبة Steuerklassen I–VI والضمان الاجتماعي بالكامل داخل المتصفح دون رفع أي بيانات.',
    navCalculator: 'الحاسبة',
    navComparator: 'مقارنة الفئات',
    navGuide: 'الدليل الضريبي',
    navFaq: 'الأسئلة الشائعة',
    heroTitle: 'حاسبة الراتب الصافي في ألمانيا وفئات الضريبة I–VI',
    heroSubtitle:
      'نموذج حتمي لحساب ضريبة الدخل الألمانية Lohnsteuer والضمان الاجتماعي GKV/PKV وضريبة التضامن والكنيسة ومقارنة تغيير الفئة الضريبية فوراً.',
    privacyLine: 'يعمل 100% محلياً في المتصفح · لا يطلب الرقم الضريبي أو الحساب البنكي',
    presetsLabel: 'سيناريوهات سريعة',
    inputSectionTitle: 'بيانات الراتب والضريبة',
    grossLabel: 'الراتب الإجمالي (Brutto)',
    payPeriodLabel: 'الفترة',
    monthly: 'شهري',
    annual: 'سنوي',
    biweekly: 'كل أسبوعين',
    weekly: 'أسبوعي',
    taxClassLabel: 'الفئة الضريبية (Steuerklasse)',
    bundeslandLabel: 'الولاية الاتحادية (Bundesland)',
    churchTaxLabel: 'ضريبة الكنيسة (Kirchensteuer)',
    healthInsuranceLabel: 'التأمين الصحي (KV)',
    gkvLabel: 'حكومي (GKV)',
    pkvLabel: 'خاص (PKV)',
    kpiNetMonthly: 'الصافي الشهري',
    kpiNetAnnual: 'الصافي السنوي',
    kpiTotalTaxes: 'الضرائب والرسوم',
    kpiTotalSocial: 'الاشتراكات الاجتماعية',
    kpiEmployerCost: 'تكلفة صاحب العمل السنوية',
    kpiEffectiveRate: 'نسبة الاستقطاع الإجمالية',
    breakdownTitle: 'تفاصيل كشف الراتب',
    comparatorTitle: 'مقارنة تغيير الفئة الضريبية (Steuerklassen-Wechsel)',
    applyClassBtn: 'تطبيق',
    currentBadge: 'الحالية',
    actionsExportJson: 'تصدير JSON',
    actionsImportJson: 'استيراد JSON',
    actionsExportCsv: 'تصدير CSV',
    actionsCopyLink: 'نسخ الرابط',
    actionsCopied: 'تم النسخ',
    actionsShareWhatsApp: 'واتساب',
    actionsPrint: 'طباعة',
    actionsReset: 'إعادة ضبط',
    guideTitle: 'كيف يعمل حساب الراتب الصافي وفئات الضريبة في ألمانيا',
    faqTitle: 'الأسئلة الشائعة',
  }),
  hi: makeLocalizedDict({
    seoTitle: 'BruttoNettoCue — जर्मन Brutto-Netto और Steuerklassen I–VI कैलकुलेटर',
    seoDescription:
      'जर्मनी में शुद्ध वेतन (Brutto-Netto), Steuerklassen I–VI स्विच, Lohnsteuer, SolZ और सामाजिक योगदान (GKV/PKV) सीधे ब्राउज़र में गणना करें।',
    navCalculator: 'कैलकुलेटर',
    navComparator: 'टैक्स क्लास तुलना',
    navGuide: 'टैक्स गाइड',
    navFaq: 'FAQ',
    heroTitle: 'जर्मन Brutto-Netto और Steuerklassen I–VI कैलकुलेटर',
    heroSubtitle:
      'प्रगतिशील Lohnsteuer, Grundfreibetrag, GKV/PKV, Zusatzbeitrag, SolZ और Kirchensteuer के साथ तुरंत शुद्ध वेतन और टैक्स क्लास बदलाव की तुलना।',
    privacyLine: '100% ब्राउज़र-आधारित · कोई Steuer-ID, IBAN या व्यक्तिगत डेटा अपलोड नहीं',
    presetsLabel: 'त्वरित परिदृश्य',
    grossLabel: 'सकल वेतन (Brutto)',
    monthly: 'मासिक',
    annual: 'वार्षिक',
    kpiNetMonthly: 'मासिक शुद्ध वेतन',
    kpiNetAnnual: 'वार्षिक शुद्ध वेतन',
    comparatorTitle: 'Steuerklasse स्विच तुलना',
    applyClassBtn: 'लागू करें',
    currentBadge: 'सक्रिय',
  }),
  ru: makeLocalizedDict({
    seoTitle: 'BruttoNettoCue — Калькулятор зарплаты Brutto-Netto в Германии и Steuerklassen I–VI',
    seoDescription:
      'Точный расчёт нетто-зарплаты в Германии (Brutto-Netto), смены налогового класса Steuerklasse I–VI, Lohnsteuer, SolZ, Kirchensteuer и GKV/PKV в браузере.',
    navCalculator: 'Калькулятор',
    navComparator: 'Смена класса',
    navGuide: 'Справочник',
    navFaq: 'Вопросы',
    heroTitle: 'Калькулятор Brutto-Netto в Германии и Steuerklassen I–VI',
    heroSubtitle:
      'Детерминированный расчёт немецкой зарплаты: прогрессивный Lohnsteuer, Grundfreibetrag, GKV/PKV с Zusatzbeitrag, Pflegeversicherung, SolZ, Kirchensteuer и сравнение смены налогового класса.',
    privacyLine: '100 % в браузере · Без передачи данных, Steuer-ID и IBAN',
    presetsLabel: 'Быстрые сценарии',
    grossLabel: 'Зарплата брутто (Brutto)',
    monthly: 'В месяц',
    annual: 'В год',
    kpiNetMonthly: 'Нетто в месяц',
    kpiNetAnnual: 'Нетто в год',
    kpiTotalTaxes: 'Налоги и сборы',
    kpiTotalSocial: 'Соцвзносы',
    comparatorTitle: 'Сравнение смены налогового класса (Steuerklasse)',
    applyClassBtn: 'Применить',
    currentBadge: 'Текущий',
    actionsExportJson: 'Экспорт JSON',
    actionsImportJson: 'Импорт JSON',
    actionsExportCsv: 'Экспорт CSV',
    actionsCopyLink: 'Копировать ссылку',
    actionsCopied: 'Скопировано',
    actionsPrint: 'Печать',
    actionsReset: 'Сброс',
  }),
  zh: makeLocalizedDict({
    seoTitle: 'BruttoNettoCue — 德国税前税后工资与 Steuerklassen I–VI 计算器',
    seoDescription:
      '100% 本地浏览器运行的德国工资税后计算器（Brutto-Netto），支持 Steuerklassen I–VI 税级切换对比、Lohnsteuer、SolZ、教会税及 GKV/PKV 社保计算。',
    navCalculator: '工资计算',
    navComparator: '税级对比',
    navGuide: '税制指南',
    navFaq: '常见问题',
    heroTitle: '德国 Brutto-Netto 工资与 Steuerklassen I–VI 税级计算器',
    heroSubtitle:
      '精确计算德国累进所得税 Lohnsteuer、Grundfreibetrag 免税额、GKV/PKV 医保与附加费率、护理/养老/失业保险及税级切换净收入差异。',
    privacyLine: '100% 本地浏览器计算 · 无需输入税号 Steuer-ID、IBAN 或任何隐私信息',
    presetsLabel: '快速场景',
    grossLabel: '税前工资 (Brutto)',
    monthly: '每月',
    annual: '每年',
    kpiNetMonthly: '每月税后净收入',
    kpiNetAnnual: '每年税后净收入',
    kpiTotalTaxes: '所得税与附加税',
    kpiTotalSocial: '社会保险个人部分',
    comparatorTitle: 'Steuerklasse 税级切换实时对比',
    applyClassBtn: '应用',
    currentBadge: '当前',
    actionsExportJson: '导出 JSON',
    actionsImportJson: '导入 JSON',
    actionsExportCsv: '导出 CSV',
    actionsCopyLink: '复制分享链接',
    actionsCopied: '已复制',
    actionsPrint: '打印报告',
    actionsReset: '重置',
  }),
  ja: makeLocalizedDict({
    seoTitle: 'BruttoNettoCue — ドイツ給与手取り（Brutto-Netto）＆税クラス I–VI 計算機',
    seoDescription:
      'ドイツの総支給額から手取り額（Brutto-Netto）、Steuerklassen I–VI の税クラス変更比較、所得税・社会保険料をブラウザ内で安全に試算。',
    navCalculator: '計算機',
    navComparator: '税クラス比較',
    navGuide: '税制ガイド',
    navFaq: 'よくある質問',
    heroTitle: 'ドイツ Brutto-Netto 給与＆税クラス I–VI 計算機',
    heroSubtitle:
      '累進所得税 Lohnsteuer、基礎控除 Grundfreibetrag、健康保険 GKV/PKV、介護・年金・雇用保険、連帯付加税、教会税および税クラス変更時の手取り差額を即時算出。',
    privacyLine: '100% ブラウザ完結 · 納税者番号・口座番号・個人情報の入力不要',
    presetsLabel: 'クイックプリセット',
    grossLabel: '額面給与 (Brutto)',
    monthly: '月額',
    annual: '年額',
    kpiNetMonthly: '手取り月額',
    kpiNetAnnual: '手取り年額',
    kpiTotalTaxes: '所得税・付加税合計',
    kpiTotalSocial: '社会保険料（本人負担）',
    comparatorTitle: 'Steuerklasse 税クラス変更比較',
    applyClassBtn: '適用',
    currentBadge: '選択中',
    actionsExportJson: 'JSON出力',
    actionsImportJson: 'JSON読込',
    actionsExportCsv: 'CSV出力',
    actionsCopyLink: '共有リンク',
    actionsCopied: 'コピー済み',
    actionsPrint: '印刷',
    actionsReset: 'リセット',
  }),
};

export function detectInitialLocale(): LocaleCode {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang') as LocaleCode | null;
  if (queryLang && SUPPORTED_LOCALES.some((l) => l.code === queryLang)) {
    return queryLang;
  }
  const saved = window.localStorage.getItem('bruttonettocue_lang') as LocaleCode | null;
  if (saved && SUPPORTED_LOCALES.some((l) => l.code === saved)) {
    return saved;
  }
  const nav = (window.navigator.language || 'en').slice(0, 2).toLowerCase() as LocaleCode;
  if (SUPPORTED_LOCALES.some((l) => l.code === nav)) {
    return nav;
  }
  return 'en';
}
