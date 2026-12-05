import React from 'react';
import {
  CalculationResult,
  TaxClass,
  TaxClassComparisonRow,
  formatCurrency,
} from '../utils/bruttoNettoEngine';
import { LocaleCode, TranslationDict } from '../i18n/translations';

interface BruttoNettoChartsProps {
  result: CalculationResult;
  comparison: TaxClassComparisonRow[];
  locale: LocaleCode;
  dict: TranslationDict;
  onSelectTaxClass: (tc: TaxClass) => void;
}

export const BruttoNettoCharts: React.FC<BruttoNettoChartsProps> = ({
  result,
  comparison,
  locale,
  dict,
  onSelectTaxClass,
}) => {
  const totalGross = Math.max(1, result.grossTotal.annual);
  const netPct = (result.netPay.annual / totalGross) * 100;
  const taxPct = (result.totalTaxes.annual / totalGross) * 100;
  const socialPct = (result.totalSocialSecurity.annual / totalGross) * 100;
  const bavPct = (result.preTaxBav.annual / totalGross) * 100;

  const segments = [
    { key: 'net', label: dict.rowNetPay, value: result.netPay.annual, pct: netPct, color: '#059669' },
    { key: 'tax', label: dict.kpiTotalTaxes, value: result.totalTaxes.annual, pct: taxPct, color: '#D97706' },
    { key: 'social', label: dict.kpiTotalSocial, value: result.totalSocialSecurity.annual, pct: socialPct, color: '#1E40AF' },
    { key: 'bav', label: dict.rowBavPreTax, value: result.preTaxBav.annual, pct: bavPct, color: '#475569' },
  ].filter((s) => s.value > 0 || s.key === 'net');

  // Compute proportional stacked bar coordinates in SVG viewBox 0..640
  const barWidth = 600;
  let cursorX = 20;
  const stackedRects = segments.map((seg) => {
    const w = Math.max(0, (seg.pct / 100) * barWidth);
    const rect = { ...seg, x: cursorX, width: w };
    cursorX += w;
    return rect;
  });

  // Tax class comparison bar chart
  const maxNetMonthly = Math.max(1, ...comparison.map((r) => r.netMonthly));
  const chartHeight = 170;
  const chartTop = 22;
  const chartBottom = 148;
  const usableH = chartBottom - chartTop;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Stacked Gross-to-Net Distribution SVG */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 print-clean-card print-break-inside-avoid">
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h3 className="text-sm font-semibold text-slate-900">{dict.chartBreakdownTitle}</h3>
          <span className="text-xs font-mono-num text-slate-500 tabular-nums">
            100.0% = {formatCurrency(result.grossTotal.monthly, locale, 0)}/{dict.monthly.toLowerCase()}
          </span>
        </div>

        <svg
          viewBox="0 0 640 84"
          className="w-full h-auto block"
          role="img"
          aria-label={dict.chartBreakdownTitle}
        >
          <rect x="20" y="16" width={barWidth} height="34" rx="6" fill="#F1F5F9" />
          <clipPath id="grossBarClip">
            <rect x="20" y="16" width={barWidth} height="34" rx="6" />
          </clipPath>
          <g clipPath="url(#grossBarClip)">
            {stackedRects.map((seg) => (
              <rect
                key={seg.key}
                x={seg.x}
                y="16"
                width={seg.width}
                height="34"
                fill={seg.color}
              >
                <title>
                  {seg.label}: {seg.pct.toFixed(1)}% ({formatCurrency(seg.value, locale, 0)})
                </title>
              </rect>
            ))}
          </g>
          {stackedRects.map((seg) =>
            seg.width > 56 ? (
              <text
                key={`${seg.key}-lbl`}
                x={seg.x + seg.width / 2}
                y="37"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11"
                fontWeight="600"
                className="tabular-nums"
              >
                {seg.pct.toFixed(1)}%
              </text>
            ) : null,
          )}
          <text x="20" y="70" fill="#64748B" fontSize="11" className="tabular-nums">
            0%
          </text>
          <text x="320" y="70" textAnchor="middle" fill="#64748B" fontSize="11" className="tabular-nums">
            50%
          </text>
          <text x="620" y="70" textAnchor="end" fill="#64748B" fontSize="11" className="tabular-nums">
            100%
          </text>
        </svg>

        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-slate-100 pt-3">
          {segments.map((seg) => (
            <div key={seg.key} className="flex items-center justify-between text-xs gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-xs shrink-0"
                  style={{ backgroundColor: seg.color }}
                  aria-hidden="true"
                />
                <span className="text-slate-600 truncate">{seg.label}</span>
              </div>
              <span className="font-mono-num text-slate-900 font-medium tabular-nums shrink-0">
                {seg.pct.toFixed(1)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Steuerklassen I-VI Monthly Net Comparison SVG */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 print-clean-card print-break-inside-avoid">
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <h3 className="text-sm font-semibold text-slate-900">{dict.chartTaxClassTitle}</h3>
          <span className="text-xs text-slate-500">
            {dict.colClass} {result.taxClass}
          </span>
        </div>

        <svg
          viewBox={`0 0 600 ${chartHeight}`}
          className="w-full h-auto block"
          role="img"
          aria-label={dict.chartTaxClassTitle}
        >
          {/* Baseline */}
          <line x1="20" y1={chartBottom} x2="580" y2={chartBottom} stroke="#E2E8F0" strokeWidth="1" />
          <line
            x1="20"
            y1={chartTop + usableH * 0.5}
            x2="580"
            y2={chartTop + usableH * 0.5}
            stroke="#F1F5F9"
            strokeDasharray="4 4"
            strokeWidth="1"
          />

          {comparison.map((row, idx) => {
            const slotW = 560 / comparison.length;
            const barW = 52;
            const x = 20 + idx * slotW + (slotW - barW) / 2;
            const h = Math.max(4, (row.netMonthly / maxNetMonthly) * usableH);
            const y = chartBottom - h;
            const fill = row.isCurrent
              ? '#1E40AF'
              : row.deltaMonthly > 0.5
                ? '#059669'
                : row.deltaMonthly < -0.5
                  ? '#D97706'
                  : '#64748B';

            return (
              <g
                key={row.taxClass}
                onClick={() => onSelectTaxClass(row.taxClass)}
                className="cursor-pointer group"
              >
                <rect
                  x={x}
                  y={y}
                  width={barW}
                  height={h}
                  rx="4"
                  fill={fill}
                  opacity={row.isCurrent ? 1 : 0.85}
                >
                  <title>
                    {dict.colClass} {row.taxClass}: {formatCurrency(row.netMonthly, locale, 0)}
                  </title>
                </rect>
                <text
                  x={x + barW / 2}
                  y={Math.max(12, y - 6)}
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="10.5"
                  fontWeight={row.isCurrent ? '700' : '500'}
                  className="tabular-nums"
                >
                  {formatCurrency(row.netMonthly, locale, 0)}
                </text>
                <text
                  x={x + barW / 2}
                  y={chartBottom + 16}
                  textAnchor="middle"
                  fill={row.isCurrent ? '#1E40AF' : '#475569'}
                  fontSize="11.5"
                  fontWeight={row.isCurrent ? '700' : '600'}
                >
                  {row.taxClass}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
