import React from 'react';
import { CalculationResult, formatCurrency } from '../utils/bruttoNettoEngine';
import { LocaleCode, TranslationDict } from '../i18n/translations';

interface BruttoNettoCueSvgProps {
  result: CalculationResult;
  locale: LocaleCode;
  dict: TranslationDict;
}

export const BruttoNettoCueSvg: React.FC<BruttoNettoCueSvgProps> = ({ result, locale, dict }) => {
  return (
    <section className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 print-clean-card print-break-inside-avoid">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">{dict.schematicTitle}</h2>
          <p className="text-xs text-slate-600 mt-0.5">{dict.schematicDesc}</p>
        </div>
        <span className="text-xs font-mono-num text-slate-500 tabular-nums shrink-0">
          {dict.colClass} {result.taxClass} · {dict.annual}
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 960 156"
          className="w-full min-w-[680px] h-auto block"
          role="img"
          aria-label={dict.schematicTitle}
        >
          <defs>
            <marker
              id="cueArrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#94A3B8" />
            </marker>
          </defs>

          {/* Node 1: Gross */}
          <rect x="8" y="24" width="164" height="96" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
          <text x="22" y="48" fill="#475569" fontSize="11" fontWeight="600">
            {dict.schematicGross}
          </text>
          <text x="22" y="76" fill="#0F172A" fontSize="16" fontWeight="700" className="tabular-nums">
            {formatCurrency(result.grossTotal.annual, locale, 0)}
          </text>
          <text x="22" y="102" fill="#64748B" fontSize="10.5" className="tabular-nums">
            {formatCurrency(result.grossTotal.monthly, locale, 0)} / mo
          </text>

          <line x1="172" y1="72" x2="198" y2="72" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#cueArrow)" />

          {/* Node 2: Pre-tax bAV */}
          <rect x="202" y="24" width="164" height="96" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
          <text x="216" y="48" fill="#475569" fontSize="11" fontWeight="600">
            {dict.schematicBav}
          </text>
          <text x="216" y="76" fill="#334155" fontSize="16" fontWeight="700" className="tabular-nums">
            -{formatCurrency(result.preTaxBav.annual, locale, 0)}
          </text>
          <text x="216" y="102" fill="#64748B" fontSize="10.5" className="tabular-nums">
            -{formatCurrency(result.preTaxBav.monthly, locale, 0)} / mo
          </text>

          <line x1="366" y1="72" x2="392" y2="72" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#cueArrow)" />

          {/* Node 3: Social Security */}
          <rect x="396" y="24" width="172" height="96" rx="8" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.2" />
          <text x="410" y="48" fill="#1E40AF" fontSize="11" fontWeight="600">
            {dict.schematicSocial}
          </text>
          <text x="410" y="76" fill="#1E3A8A" fontSize="16" fontWeight="700" className="tabular-nums">
            -{formatCurrency(result.totalSocialSecurity.annual, locale, 0)}
          </text>
          <text x="410" y="102" fill="#1E40AF" fontSize="10.5" className="tabular-nums">
            {result.effectiveSocialRatePct.toFixed(1)}% · KV/PV/RV/AV
          </text>

          <line x1="568" y1="72" x2="594" y2="72" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#cueArrow)" />

          {/* Node 4: Income Tax & Surcharges */}
          <rect x="598" y="24" width="172" height="96" rx="8" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="1.2" />
          <text x="612" y="48" fill="#B45309" fontSize="11" fontWeight="600">
            {dict.schematicTaxes}
          </text>
          <text x="612" y="76" fill="#92400E" fontSize="16" fontWeight="700" className="tabular-nums">
            -{formatCurrency(result.totalTaxes.annual, locale, 0)}
          </text>
          <text x="612" y="102" fill="#B45309" fontSize="10.5" className="tabular-nums">
            {result.effectiveTaxRatePct.toFixed(1)}% · LSt/SolZ/KiSt
          </text>

          <line x1="770" y1="72" x2="796" y2="72" stroke="#94A3B8" strokeWidth="1.5" markerEnd="url(#cueArrow)" />

          {/* Node 5: Net Pay */}
          <rect x="800" y="24" width="152" height="96" rx="8" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.5" />
          <text x="814" y="48" fill="#047857" fontSize="11" fontWeight="600">
            {dict.schematicNet}
          </text>
          <text x="814" y="76" fill="#065F46" fontSize="16" fontWeight="800" className="tabular-nums">
            {formatCurrency(result.netPay.annual, locale, 0)}
          </text>
          <text x="814" y="102" fill="#047857" fontSize="10.5" fontWeight="600" className="tabular-nums">
            {formatCurrency(result.netPay.monthly, locale, 0)} / mo
          </text>

          {/* Bottom axis annotation */}
          <text x="8" y="144" fill="#64748B" fontSize="10.5" className="tabular-nums">
            {dict.kpiEmployerCost}: {formatCurrency(result.employerTotalAnnual, locale, 0)}
          </text>
          <text x="952" y="144" textAnchor="end" fill="#64748B" fontSize="10.5" className="tabular-nums">
            {dict.kpiEffectiveRate}: {result.effectiveTotalDeductionPct.toFixed(1)}%
          </text>
        </svg>
      </div>
    </section>
  );
};
