import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  Globe,
  MessageCircle,
  Printer,
  RotateCcw,
  SlidersHorizontal,
  Upload,
} from 'lucide-react';
import {
  ALL_TAX_CLASSES,
  BUNDESLAENDER,
  Bundesland,
  CalculatorInput,
  ChurchTaxOption,
  DEFAULT_CALCULATOR_INPUT,
  PRESET_SCENARIOS,
  TaxClass,
  calculateBruttoNetto,
  compareAllTaxClasses,
  formatCurrency,
} from './utils/bruttoNettoEngine';
import {
  LocaleCode,
  SUPPORTED_LOCALES,
  TRANSLATIONS,
  detectInitialLocale,
} from './i18n/translations';
import { CANONICAL_ORIGIN, syncSeoMetadata } from './utils/seoSync';
import {
  buildShareUrl,
  buildWhatsAppShareUrl,
  downloadCsvReport,
  downloadJsonScenario,
  encodeStateToHash,
  loadSavedState,
  sanitizeCalculatorInput,
  saveStateLocally,
} from './utils/storageAndShare';
import { BruttoNettoCharts } from './components/BruttoNettoCharts';
import { BruttoNettoCueSvg } from './components/BruttoNettoCueSvg';
import { TaxClassComparator } from './components/TaxClassComparator';
import { EditorialGuide } from './components/EditorialGuide';

export default function App() {
  const [locale, setLocale] = useState<LocaleCode>(() => detectInitialLocale());
  const [input, setInput] = useState<CalculatorInput>(() => loadSavedState());
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const dict = TRANSLATIONS[locale] ?? TRANSLATIONS.en;

  useEffect(() => {
    syncSeoMetadata(locale, dict);
    try {
      window.localStorage.setItem('bruttonettocue_lang', locale);
    } catch {
      // Ignore storage failures
    }
  }, [locale, dict]);

  useEffect(() => {
    saveStateLocally(input);
  }, [input]);

  const result = useMemo(() => calculateBruttoNetto(input), [input]);
  const comparison = useMemo(() => compareAllTaxClasses(input, result), [input, result]);

  const handleLocaleChange = (nextLocale: LocaleCode) => {
    setLocale(nextLocale);
    const url = new URL(window.location.href);
    if (nextLocale === 'en') {
      url.searchParams.delete('lang');
    } else {
      url.searchParams.set('lang', nextLocale);
    }
    window.history.replaceState({}, '', url.toString());
  };

  const updateInput = <K extends keyof CalculatorInput>(key: K, value: CalculatorInput[K]) => {
    setInput((prev) => ({ ...prev, [key]: value }));
  };

  const handleBundeslandChange = (code: Bundesland) => {
    const info = BUNDESLAENDER.find((b) => b.code === code);
    setInput((prev) => ({
      ...prev,
      bundesland: code,
      churchTax: prev.churchTax === 'none' ? 'none' : (info?.churchRate ?? '9'),
    }));
  };

  const handleChildrenChange = (count: number) => {
    const safe = Math.max(0, Math.min(5, count));
    setInput((prev) => ({
      ...prev,
      childrenCount: safe,
      pflegeChildlessSurcharge: safe === 0,
    }));
  };

  const applyPreset = (presetPatch: Partial<CalculatorInput>) => {
    setInput({
      ...DEFAULT_CALCULATOR_INPUT,
      ...presetPatch,
      note: '',
    });
  };

  const handleCopyShareLink = async () => {
    const hash = encodeStateToHash(input);
    window.history.replaceState({}, '', `${window.location.pathname}${window.location.search}${hash}`);
    const canonicalShareUrl = buildShareUrl(input, locale);
    try {
      await navigator.clipboard.writeText(canonicalShareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    }
  };

  const handleImportJson = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const candidate = parsed?.scenario ? parsed.scenario : parsed;
        const sanitized = sanitizeCalculatorInput(candidate);
        if (!sanitized) {
          setStatusMessage({ type: 'error', text: dict.importError });
        } else {
          setInput(sanitized);
          setStatusMessage({ type: 'success', text: dict.importSuccess });
        }
      } catch {
        setStatusMessage({ type: 'error', text: dict.importError });
      }
      window.setTimeout(() => setStatusMessage(null), 3500);
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const handleReset = () => {
    setInput(DEFAULT_CALCULATOR_INPUT);
    if (window.location.hash) {
      window.history.replaceState({}, '', `${window.location.pathname}${window.location.search}`);
    }
  };

  const whatsappUrl = buildWhatsAppShareUrl(input, result, locale, dict);

  const breakdownRows = [
    {
      label: dict.rowGrossTotal,
      monthly: result.grossTotal.monthly,
      annual: result.grossTotal.annual,
      pct: 100,
      tone: 'neutral' as const,
    },
    ...(result.preTaxBav.annual > 0
      ? [
          {
            label: dict.rowBavPreTax,
            monthly: -result.preTaxBav.monthly,
            annual: -result.preTaxBav.annual,
            pct: (result.preTaxBav.annual / Math.max(1, result.grossTotal.annual)) * 100,
            tone: 'muted' as const,
          },
        ]
      : []),
    {
      label: dict.rowLohnsteuer,
      monthly: -result.lohnsteuer.monthly,
      annual: -result.lohnsteuer.annual,
      pct: (result.lohnsteuer.annual / Math.max(1, result.grossTotal.annual)) * 100,
      tone: 'tax' as const,
    },
    {
      label: dict.rowSolz,
      monthly: -result.solz.monthly,
      annual: -result.solz.annual,
      pct: (result.solz.annual / Math.max(1, result.grossTotal.annual)) * 100,
      tone: 'tax' as const,
    },
    {
      label: dict.rowKirchensteuer,
      monthly: -result.kirchensteuer.monthly,
      annual: -result.kirchensteuer.annual,
      pct: (result.kirchensteuer.annual / Math.max(1, result.grossTotal.annual)) * 100,
      tone: 'tax' as const,
    },
    {
      label: dict.rowKv,
      monthly: -result.kvEmployee.monthly,
      annual: -result.kvEmployee.annual,
      pct: (result.kvEmployee.annual / Math.max(1, result.grossTotal.annual)) * 100,
      tone: 'social' as const,
    },
    {
      label: dict.rowPv,
      monthly: -result.pvEmployee.monthly,
      annual: -result.pvEmployee.annual,
      pct: (result.pvEmployee.annual / Math.max(1, result.grossTotal.annual)) * 100,
      tone: 'social' as const,
    },
    {
      label: dict.rowRv,
      monthly: -result.rvEmployee.monthly,
      annual: -result.rvEmployee.annual,
      pct: (result.rvEmployee.annual / Math.max(1, result.grossTotal.annual)) * 100,
      tone: 'social' as const,
    },
    {
      label: dict.rowAv,
      monthly: -result.avEmployee.monthly,
      annual: -result.avEmployee.annual,
      pct: (result.avEmployee.annual / Math.max(1, result.grossTotal.annual)) * 100,
      tone: 'social' as const,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      {/* Top Bar: 3-zone contract */}
      <header className="bg-white border-b border-[#E2E8F0] no-print">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href={CANONICAL_ORIGIN}
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            BruttoNettoCue
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#calculator" className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0">
              {dict.navCalculator}
            </a>
            <a href="#comparator" className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0">
              {dict.navComparator}
            </a>
            <a href="#guide" className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0">
              {dict.navGuide}
            </a>
            <a href="#faq" className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0">
              {dict.navFaq}
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <div
              className="inline-flex items-center p-0.5 bg-slate-100 border border-slate-200 rounded-lg"
              role="group"
              aria-label="DE / EN Switch"
            >
              <button
                type="button"
                onClick={() => handleLocaleChange('de')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  locale === 'de'
                    ? 'bg-[#1E40AF] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                DE
              </button>
              <button
                type="button"
                onClick={() => handleLocaleChange('en')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  locale === 'en'
                    ? 'bg-[#1E40AF] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EN
              </button>
            </div>

            <label className="relative inline-flex items-center">
              <span className="sr-only">Language</span>
              <Globe className="w-3.5 h-3.5 text-slate-500 absolute start-2.5 pointer-events-none" aria-hidden="true" />
              <select
                value={locale}
                onChange={(e) => handleLocaleChange(e.target.value as LocaleCode)}
                aria-label="Select language"
                className="ps-8 pe-6 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-700 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/25 cursor-pointer"
              >
                {SUPPORTED_LOCALES.map((loc) => (
                  <option key={loc.code} value={loc.code}>
                    {loc.nativeName}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Hero Intro */}
        <section className="space-y-3">
          <div className="max-w-3xl space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              {dict.heroTitle}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{dict.heroSubtitle}</p>
          </div>
          <p className="text-xs text-slate-500">{dict.privacyLine}</p>

          {/* Workspace Toolbar: Presets + Export/Import/Share/Print */}
          <div className="pt-2 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 no-print">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 me-1">{dict.presetsLabel}:</span>
              {PRESET_SCENARIOS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset.input)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-[#1E40AF] hover:text-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {dict[preset.labelKey as keyof typeof dict] as string}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => downloadCsvReport(input, result, comparison, dict)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{dict.actionsExportCsv}</span>
              </button>

              <button
                type="button"
                onClick={() => downloadJsonScenario(input)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{dict.actionsExportJson}</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{dict.actionsImportJson}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportJson}
                className="hidden"
              />

              <button
                type="button"
                onClick={handleCopyShareLink}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  copiedLink
                    ? 'bg-[#059669] text-white border-[#059669]'
                    : 'bg-white text-[#1E40AF] border-blue-200 hover:bg-blue-50'
                }`}
              >
                {copiedLink ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copiedLink ? dict.actionsCopied : dict.actionsCopyLink}</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#D97706] bg-white border border-amber-200 hover:bg-amber-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{dict.actionsShareWhatsApp}</span>
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{dict.actionsPrint}</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{dict.actionsReset}</span>
              </button>
            </div>
          </div>

          {statusMessage && (
            <p
              className={`text-xs font-medium ${
                statusMessage.type === 'error' ? 'text-red-600' : 'text-[#059669]'
              }`}
            >
              {statusMessage.text}
            </p>
          )}
        </section>

        {/* Main 2-Column Calculator Grid */}
        <section id="calculator" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Inputs */}
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 space-y-5 print-clean-card">
            <h2 className="text-base font-bold text-slate-900">{dict.inputSectionTitle}</h2>

            {/* Gross Salary & Period */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="gross-amount" className="text-xs font-semibold text-slate-700">
                  {dict.grossLabel}
                </label>
                <div className="inline-flex p-0.5 bg-slate-100 border border-slate-200 rounded-lg">
                  <button
                    type="button"
                    onClick={() => updateInput('payPeriod', 'monthly')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      input.payPeriod === 'monthly'
                        ? 'bg-white text-[#1E40AF] font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {dict.monthly}
                  </button>
                  <button
                    type="button"
                    onClick={() => updateInput('payPeriod', 'annual')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      input.payPeriod === 'annual'
                        ? 'bg-white text-[#1E40AF] font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {dict.annual}
                  </button>
                </div>
              </div>

              <div className="relative">
                <span className="absolute start-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-500">
                  €
                </span>
                <input
                  id="gross-amount"
                  type="number"
                  min={0}
                  step={100}
                  value={input.grossAmount}
                  onChange={(e) => updateInput('grossAmount', Math.max(0, Number(e.target.value) || 0))}
                  className="w-full ps-8 pe-4 py-2.5 text-base font-mono-num font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/20 tabular-nums"
                />
              </div>

              <input
                type="range"
                aria-label={dict.grossLabel}
                min={input.payPeriod === 'monthly' ? 1000 : 12000}
                max={input.payPeriod === 'monthly' ? 20000 : 240000}
                step={input.payPeriod === 'monthly' ? 100 : 1000}
                value={Math.min(
                  input.payPeriod === 'monthly' ? 20000 : 240000,
                  Math.max(input.payPeriod === 'monthly' ? 1000 : 12000, input.grossAmount),
                )}
                onChange={(e) => updateInput('grossAmount', Number(e.target.value))}
                className="w-full accent-[#1E40AF] cursor-pointer no-print"
              />
            </div>

            {/* Steuerklasse Selector */}
            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700">{dict.taxClassLabel}</span>
                <span className="text-xs text-slate-500 text-end">
                  {dict.taxClassDescriptions[input.taxClass]}
                </span>
              </div>
              <div className="grid grid-cols-6 gap-1.5" role="radiogroup" aria-label={dict.taxClassLabel}>
                {ALL_TAX_CLASSES.map((tc) => (
                  <button
                    key={tc}
                    type="button"
                    onClick={() => updateInput('taxClass', tc)}
                    aria-pressed={input.taxClass === tc}
                    className={`py-2 text-sm font-mono-num font-bold rounded-lg border transition-colors cursor-pointer ${
                      input.taxClass === tc
                        ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {tc}
                  </button>
                ))}
              </div>
            </div>

            {/* Bundesland & Kirchensteuer */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1.5">
                <label htmlFor="bundesland-select" className="block text-xs font-semibold text-slate-700">
                  {dict.bundeslandLabel}
                </label>
                <select
                  id="bundesland-select"
                  value={input.bundesland}
                  onChange={(e) => handleBundeslandChange(e.target.value as Bundesland)}
                  className="w-full px-3 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF]"
                >
                  {BUNDESLAENDER.map((b) => (
                    <option key={b.code} value={b.code}>
                      {locale === 'de' ? b.labelDe : b.labelEn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="church-tax-select" className="block text-xs font-semibold text-slate-700">
                  {dict.churchTaxLabel}
                </label>
                <select
                  id="church-tax-select"
                  value={input.churchTax}
                  onChange={(e) => updateInput('churchTax', e.target.value as ChurchTaxOption)}
                  className="w-full px-3 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF]"
                >
                  <option value="none">{dict.churchNone}</option>
                  <option value="8">{dict.church8}</option>
                  <option value="9">{dict.church9}</option>
                </select>
              </div>
            </div>

            {/* Health Insurance (GKV / PKV) */}
            <div className="space-y-3 pt-1 border-t border-slate-100">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700">{dict.healthInsuranceLabel}</span>
                <div className="inline-flex p-0.5 bg-slate-100 border border-slate-200 rounded-lg">
                  <button
                    type="button"
                    onClick={() => updateInput('healthInsuranceType', 'gkv')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      input.healthInsuranceType === 'gkv'
                        ? 'bg-white text-[#1E40AF] font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {dict.gkvLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => updateInput('healthInsuranceType', 'pkv')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      input.healthInsuranceType === 'pkv'
                        ? 'bg-white text-[#1E40AF] font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {dict.pkvLabel}
                  </button>
                </div>
              </div>

              {input.healthInsuranceType === 'gkv' ? (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="zusatzbeitrag" className="font-medium text-slate-700">
                      {dict.zusatzbeitragLabel}
                    </label>
                    <span className="font-mono-num font-semibold text-slate-900 tabular-nums">
                      {input.kvZusatzbeitragPct.toFixed(2)}%
                    </span>
                  </div>
                  <input
                    id="zusatzbeitrag"
                    type="number"
                    min={0}
                    max={6}
                    step={0.1}
                    value={input.kvZusatzbeitragPct}
                    onChange={(e) =>
                      updateInput('kvZusatzbeitragPct', Math.min(6, Math.max(0, Number(e.target.value) || 0)))
                    }
                    className="w-full px-3 py-2 text-sm font-mono-num bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF] tabular-nums"
                  />
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="space-y-1.5">
                    <label htmlFor="pkv-premium" className="block text-xs font-medium text-slate-700">
                      {dict.pkvMonthlyLabel}
                    </label>
                    <input
                      id="pkv-premium"
                      type="number"
                      min={0}
                      max={4000}
                      step={10}
                      value={input.pkvMonthlyPremium}
                      onChange={(e) =>
                        updateInput('pkvMonthlyPremium', Math.max(0, Number(e.target.value) || 0))
                      }
                      className="w-full px-3 py-2 text-sm font-mono-num bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF] tabular-nums"
                    />
                  </div>
                  <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={input.pkvEmployerSubsidy}
                      onChange={(e) => updateInput('pkvEmployerSubsidy', e.target.checked)}
                      className="rounded border-slate-300 accent-[#1E40AF]"
                    />
                    <span>{dict.pkvEmployerSubsidyLabel}</span>
                  </label>
                </div>
              )}
            </div>

            {/* Children & Pflegeversicherung */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1 border-t border-slate-100">
              <div className="space-y-1.5">
                <label htmlFor="children-count" className="block text-xs font-semibold text-slate-700">
                  {dict.childrenCountLabel}
                </label>
                <div className="flex items-center gap-1.5">
                  {[0, 1, 2, 3, 4].map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => handleChildrenChange(cnt)}
                      className={`flex-1 py-1.5 text-xs font-mono-num font-semibold rounded-lg border transition-colors cursor-pointer ${
                        input.childrenCount === cnt
                          ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {cnt === 4 ? '4+' : cnt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-end pb-1">
                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={input.childrenCount === 0 && input.pflegeChildlessSurcharge}
                    disabled={input.childrenCount > 0}
                    onChange={(e) => updateInput('pflegeChildlessSurcharge', e.target.checked)}
                    className="rounded border-slate-300 accent-[#1E40AF] disabled:opacity-40"
                  />
                  <span>{dict.pflegeChildlessLabel}</span>
                </label>
              </div>
            </div>

            {/* bAV & Annual Bonus */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1 border-t border-slate-100">
              <div className="space-y-1.5">
                <label htmlFor="bav-monthly" className="block text-xs font-semibold text-slate-700">
                  {dict.bavLabel}
                </label>
                <input
                  id="bav-monthly"
                  type="number"
                  min={0}
                  max={2000}
                  step={25}
                  value={input.monthlyPreTaxBav}
                  onChange={(e) => updateInput('monthlyPreTaxBav', Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 text-sm font-mono-num bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF] tabular-nums"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="annual-bonus" className="block text-xs font-semibold text-slate-700">
                  {dict.annualBonusLabel}
                </label>
                <input
                  id="annual-bonus"
                  type="number"
                  min={0}
                  step={250}
                  value={input.annualBonus}
                  onChange={(e) => updateInput('annualBonus', Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 text-sm font-mono-num bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF] tabular-nums"
                />
              </div>
            </div>

            {/* Collapsible Advanced Statutory Parameters */}
            <div className="pt-2 border-t border-slate-100 no-print">
              <button
                type="button"
                onClick={() => setShowAdvanced((s) => !s)}
                aria-expanded={showAdvanced}
                className="w-full flex items-center justify-between text-xs font-semibold text-slate-700 hover:text-[#1E40AF] py-1 cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{dict.advancedParamsToggle}</span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${showAdvanced ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {showAdvanced && (
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="space-y-1">
                    <label htmlFor="grundfreibetrag" className="block text-xs text-slate-600">
                      {dict.grundfreibetragLabel}
                    </label>
                    <input
                      id="grundfreibetrag"
                      type="number"
                      min={0}
                      step={50}
                      value={input.grundfreibetrag}
                      onChange={(e) =>
                        updateInput('grundfreibetrag', Math.max(0, Number(e.target.value) || 0))
                      }
                      className="w-full px-2.5 py-1.5 text-xs font-mono-num bg-white border border-slate-300 rounded-md tabular-nums"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="rv-rate" className="block text-xs text-slate-600">
                      {dict.rvRateLabel}
                    </label>
                    <input
                      id="rv-rate"
                      type="number"
                      min={0}
                      max={30}
                      step={0.1}
                      value={input.rvRateTotalPct}
                      onChange={(e) =>
                        updateInput('rvRateTotalPct', Math.max(0, Number(e.target.value) || 0))
                      }
                      className="w-full px-2.5 py-1.5 text-xs font-mono-num bg-white border border-slate-300 rounded-md tabular-nums"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="av-rate" className="block text-xs text-slate-600">
                      {dict.avRateLabel}
                    </label>
                    <input
                      id="av-rate"
                      type="number"
                      min={0}
                      max={10}
                      step={0.1}
                      value={input.avRateTotalPct}
                      onChange={(e) =>
                        updateInput('avRateTotalPct', Math.max(0, Number(e.target.value) || 0))
                      }
                      className="w-full px-2.5 py-1.5 text-xs font-mono-num bg-white border border-slate-300 rounded-md tabular-nums"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="bbg-kv" className="block text-xs text-slate-600">
                      {dict.bbgKvPvLabel}
                    </label>
                    <input
                      id="bbg-kv"
                      type="number"
                      min={12000}
                      step={150}
                      value={input.bbgKvPvAnnual}
                      onChange={(e) =>
                        updateInput('bbgKvPvAnnual', Math.max(12000, Number(e.target.value) || 66150))
                      }
                      className="w-full px-2.5 py-1.5 text-xs font-mono-num bg-white border border-slate-300 rounded-md tabular-nums"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="bbg-rv" className="block text-xs text-slate-600">
                      {dict.bbgRvAvLabel}
                    </label>
                    <input
                      id="bbg-rv"
                      type="number"
                      min={12000}
                      step={600}
                      value={input.bbgRvAvAnnual}
                      onChange={(e) =>
                        updateInput('bbgRvAvAnnual', Math.max(12000, Number(e.target.value) || 96600))
                      }
                      className="w-full px-2.5 py-1.5 text-xs font-mono-num bg-white border border-slate-300 rounded-md tabular-nums"
                    />
                  </div>

                  <div className="flex items-end pb-1">
                    <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={input.solzEnabled}
                        onChange={(e) => updateInput('solzEnabled', e.target.checked)}
                        className="rounded border-slate-300 accent-[#1E40AF]"
                      />
                      <span>{dict.solzToggleLabel}</span>
                    </label>
                  </div>
                </div>
              )}
            </div>

            {/* Scenario Notes */}
            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <label htmlFor="scenario-notes" className="block text-xs font-semibold text-slate-700">
                {dict.notesLabel}
              </label>
              <textarea
                id="scenario-notes"
                rows={2}
                value={input.note}
                onChange={(e) => updateInput('note', e.target.value.slice(0, 600))}
                placeholder={dict.notesPlaceholder}
                className="w-full px-3 py-2 text-xs text-slate-800 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF] resize-y"
              />
            </div>
          </div>

          {/* Right Column: KPIs & Detailed Payroll Table */}
          <div className="lg:col-span-7 space-y-6">
            {/* 4-Metric KPI Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 print-clean-card">
                <p className="text-xs font-medium text-slate-500">{dict.kpiNetMonthly}</p>
                <p className="mt-1.5 text-xl sm:text-2xl font-extrabold font-mono-num tabular-nums text-[#059669]">
                  {formatCurrency(result.netPay.monthly, locale, 2)}
                </p>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 print-clean-card">
                <p className="text-xs font-medium text-slate-500">{dict.kpiNetAnnual}</p>
                <p className="mt-1.5 text-xl sm:text-2xl font-extrabold font-mono-num tabular-nums text-[#059669]">
                  {formatCurrency(result.netPay.annual, locale, 0)}
                </p>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 print-clean-card">
                <p className="text-xs font-medium text-slate-500">{dict.kpiTotalTaxes}</p>
                <p className="mt-1.5 text-xl sm:text-2xl font-bold font-mono-num tabular-nums text-[#D97706]">
                  {formatCurrency(result.totalTaxes.monthly, locale, 2)}
                </p>
                <p className="text-xs font-mono-num text-slate-500 tabular-nums mt-0.5">
                  {result.effectiveTaxRatePct.toFixed(1)}%
                </p>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 print-clean-card">
                <p className="text-xs font-medium text-slate-500">{dict.kpiTotalSocial}</p>
                <p className="mt-1.5 text-xl sm:text-2xl font-bold font-mono-num tabular-nums text-[#1E40AF]">
                  {formatCurrency(result.totalSocialSecurity.monthly, locale, 2)}
                </p>
                <p className="text-xs font-mono-num text-slate-500 tabular-nums mt-0.5">
                  {result.effectiveSocialRatePct.toFixed(1)}%
                </p>
              </div>
            </div>

            {/* Detailed Payroll Breakdown Table */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 print-clean-card">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <h2 className="text-base font-bold text-slate-900">{dict.breakdownTitle}</h2>
                <span className="text-xs font-mono-num text-slate-500 tabular-nums">
                  {dict.colClass} {result.taxClass} · {dict.kpiEffectiveRate}:{' '}
                  {result.effectiveTotalDeductionPct.toFixed(1)}%
                </span>
              </div>

              <div className="overflow-x-auto -mx-5 sm:mx-0">
                <div className="inline-block min-w-full align-middle px-5 sm:px-0">
                  <table className="min-w-full border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                        <th scope="col" className="py-2 pe-4 text-start">
                          {dict.colItem}
                        </th>
                        <th scope="col" className="py-2 px-3 text-end whitespace-nowrap">
                          {dict.colMonthly}
                        </th>
                        <th scope="col" className="py-2 px-3 text-end whitespace-nowrap">
                          {dict.colAnnual}
                        </th>
                        <th scope="col" className="py-2 ps-3 text-end whitespace-nowrap">
                          {dict.colShare}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {breakdownRows.map((row) => {
                        const valColor =
                          row.tone === 'tax'
                            ? 'text-[#D97706]'
                            : row.tone === 'social'
                              ? 'text-[#1E40AF]'
                              : row.tone === 'muted'
                                ? 'text-slate-600'
                                : 'text-slate-900 font-semibold';

                        return (
                          <tr key={row.label} className="hover:bg-slate-50/70">
                            <td className="py-2.5 pe-4 text-slate-700">{row.label}</td>
                            <td
                              className={`py-2.5 px-3 text-end font-mono-num tabular-nums whitespace-nowrap ${valColor}`}
                            >
                              {formatCurrency(row.monthly, locale, 2)}
                            </td>
                            <td
                              className={`py-2.5 px-3 text-end font-mono-num tabular-nums whitespace-nowrap ${valColor}`}
                            >
                              {formatCurrency(row.annual, locale, 0)}
                            </td>
                            <td className="py-2.5 ps-3 text-end font-mono-num tabular-nums text-slate-500 whitespace-nowrap">
                              {row.pct.toFixed(1)}%
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                    <tfoot>
                      <tr className="border-t border-slate-200 text-xs text-slate-600">
                        <td className="py-2.5 pe-4 font-medium">{dict.rowTotalDeductions}</td>
                        <td className="py-2.5 px-3 text-end font-mono-num tabular-nums whitespace-nowrap">
                          -{formatCurrency(result.totalDeductions.monthly, locale, 2)}
                        </td>
                        <td className="py-2.5 px-3 text-end font-mono-num tabular-nums whitespace-nowrap">
                          -{formatCurrency(result.totalDeductions.annual, locale, 0)}
                        </td>
                        <td className="py-2.5 ps-3 text-end font-mono-num tabular-nums whitespace-nowrap">
                          {result.effectiveTotalDeductionPct.toFixed(1)}%
                        </td>
                      </tr>
                      <tr className="border-t-2 border-slate-300 bg-emerald-50/40">
                        <td className="py-3 pe-4 font-bold text-slate-900">{dict.rowNetPay}</td>
                        <td className="py-3 px-3 text-end font-mono-num tabular-nums font-extrabold text-[#059669] whitespace-nowrap">
                          {formatCurrency(result.netPay.monthly, locale, 2)}
                        </td>
                        <td className="py-3 px-3 text-end font-mono-num tabular-nums font-extrabold text-[#059669] whitespace-nowrap">
                          {formatCurrency(result.netPay.annual, locale, 0)}
                        </td>
                        <td className="py-3 ps-3 text-end font-mono-num tabular-nums font-bold text-[#059669] whitespace-nowrap">
                          {(
                            (result.netPay.annual / Math.max(1, result.grossTotal.annual)) *
                            100
                          ).toFixed(1)}
                          %
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              {/* Net Pay Equivalents & Employer Cost */}
              <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <span className="text-slate-500 block">{dict.monthly}</span>
                  <span className="font-mono-num font-semibold text-slate-900 tabular-nums">
                    {formatCurrency(result.netPay.monthly, locale, 2)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">{dict.biweekly}</span>
                  <span className="font-mono-num font-semibold text-slate-900 tabular-nums">
                    {formatCurrency(result.netPay.biweekly, locale, 2)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">{dict.weekly}</span>
                  <span className="font-mono-num font-semibold text-slate-900 tabular-nums">
                    {formatCurrency(result.netPay.weekly, locale, 2)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">{dict.kpiEmployerCost}</span>
                  <span className="font-mono-num font-semibold text-slate-900 tabular-nums">
                    {formatCurrency(result.employerTotalAnnual, locale, 0)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Visual SVG Breakdown & Class Chart */}
        <BruttoNettoCharts
          result={result}
          comparison={comparison}
          locale={locale}
          dict={dict}
          onSelectTaxClass={(tc: TaxClass) => updateInput('taxClass', tc)}
        />

        {/* Static Architectural Calculation Schematic */}
        <BruttoNettoCueSvg result={result} locale={locale} dict={dict} />

        {/* Steuerklassen Switch Comparator */}
        <TaxClassComparator
          comparison={comparison}
          locale={locale}
          dict={dict}
          onApplyTaxClass={(tc: TaxClass) => updateInput('taxClass', tc)}
        />

        {/* Editorial SEO Guide, FAQ, and Disclaimer */}
        <EditorialGuide dict={dict} />
      </main>

      <footer className="bg-white border-t border-[#E2E8F0] py-5 no-print">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>{dict.footerNote}</span>
          <a
            href={CANONICAL_ORIGIN}
            className="hover:text-[#1E40AF] transition-colors"
          >
            {CANONICAL_ORIGIN}
          </a>
        </div>
      </footer>
    </div>
  );
}
