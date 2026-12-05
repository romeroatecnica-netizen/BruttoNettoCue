import React from 'react';
import { ArrowRightLeft, Check } from 'lucide-react';
import { TaxClass, TaxClassComparisonRow, formatCurrency } from '../utils/bruttoNettoEngine';
import { LocaleCode, TranslationDict } from '../i18n/translations';

interface TaxClassComparatorProps {
  comparison: TaxClassComparisonRow[];
  locale: LocaleCode;
  dict: TranslationDict;
  onApplyTaxClass: (tc: TaxClass) => void;
}

export const TaxClassComparator: React.FC<TaxClassComparatorProps> = ({
  comparison,
  locale,
  dict,
  onApplyTaxClass,
}) => {
  return (
    <section
      id="comparator"
      className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 print-clean-card print-break-inside-avoid"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <ArrowRightLeft className="w-4 h-4 text-[#1E40AF] shrink-0" aria-hidden="true" />
            <span>{dict.comparatorTitle}</span>
          </h2>
          <p className="text-sm text-slate-600 mt-1">{dict.comparatorSubtitle}</p>
        </div>
      </div>

      <div className="overflow-x-auto -mx-5 sm:mx-0">
        <div className="inline-block min-w-full align-middle px-5 sm:px-0">
          <table className="min-w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th scope="col" className="py-2.5 pe-4 text-start whitespace-nowrap">
                  {dict.colClass}
                </th>
                <th scope="col" className="py-2.5 px-3 text-end whitespace-nowrap">
                  {dict.colNetMonthly}
                </th>
                <th scope="col" className="py-2.5 px-3 text-end whitespace-nowrap">
                  {dict.colNetAnnual}
                </th>
                <th scope="col" className="py-2.5 px-3 text-end whitespace-nowrap">
                  {dict.colDiffMonthly}
                </th>
                <th scope="col" className="py-2.5 px-3 text-end whitespace-nowrap">
                  {dict.colDiffAnnual}
                </th>
                <th scope="col" className="py-2.5 px-3 text-end whitespace-nowrap">
                  {dict.colTotalDeductionPct}
                </th>
                <th scope="col" className="py-2.5 ps-3 text-end whitespace-nowrap no-print">
                  {dict.colAction}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {comparison.map((row) => {
                const isGain = row.deltaMonthly > 0.5;
                const isLoss = row.deltaMonthly < -0.5;
                const deltaClass = row.isCurrent
                  ? 'text-slate-400'
                  : isGain
                    ? 'text-[#059669] font-semibold'
                    : isLoss
                      ? 'text-[#D97706] font-semibold'
                      : 'text-slate-500';
                const sign = row.deltaMonthly > 0.5 ? '+' : '';

                return (
                  <tr
                    key={row.taxClass}
                    className={
                      row.isCurrent
                        ? 'bg-blue-50/50 transition-colors'
                        : 'hover:bg-slate-50/80 transition-colors'
                    }
                  >
                    <td className="py-3 pe-4">
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className={`font-mono-num font-bold text-sm ${
                            row.isCurrent ? 'text-[#1E40AF]' : 'text-slate-900'
                          }`}
                        >
                          {row.taxClass}
                        </span>
                        <span className="text-xs text-slate-500 hidden md:inline">
                          {dict.taxClassDescriptions[row.taxClass]}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-end font-mono-num tabular-nums font-semibold text-slate-900 whitespace-nowrap">
                      {formatCurrency(row.netMonthly, locale, 2)}
                    </td>
                    <td className="py-3 px-3 text-end font-mono-num tabular-nums text-slate-700 whitespace-nowrap">
                      {formatCurrency(row.netAnnual, locale, 0)}
                    </td>
                    <td className={`py-3 px-3 text-end font-mono-num tabular-nums whitespace-nowrap ${deltaClass}`}>
                      {row.isCurrent ? '—' : `${sign}${formatCurrency(row.deltaMonthly, locale, 2)}`}
                    </td>
                    <td className={`py-3 px-3 text-end font-mono-num tabular-nums whitespace-nowrap ${deltaClass}`}>
                      {row.isCurrent ? '—' : `${sign}${formatCurrency(row.deltaAnnual, locale, 0)}`}
                    </td>
                    <td className="py-3 px-3 text-end font-mono-num tabular-nums text-slate-600 whitespace-nowrap">
                      {row.effectiveDeductionPct.toFixed(1)}%
                    </td>
                    <td className="py-3 ps-3 text-end whitespace-nowrap no-print">
                      {row.isCurrent ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF]">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{dict.currentBadge}</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onApplyTaxClass(row.taxClass)}
                          className="px-3 py-1.5 text-xs font-medium text-[#1E40AF] border border-blue-200 bg-white hover:bg-blue-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {dict.applyClassBtn}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
