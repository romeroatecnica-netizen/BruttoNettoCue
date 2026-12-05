import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TranslationDict } from '../i18n/translations';

interface EditorialGuideProps {
  dict: TranslationDict;
}

export const EditorialGuide: React.FC<EditorialGuideProps> = ({ dict }) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <div className="space-y-8 print-break-inside-avoid">
      <section id="guide" className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 print-clean-card">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">{dict.guideTitle}</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <article className="space-y-2.5">
            <h3 className="text-base font-semibold text-slate-900">{dict.guideSec1Title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{dict.guideSec1Body}</p>
          </article>

          <article className="space-y-2.5">
            <h3 className="text-base font-semibold text-slate-900">{dict.guideSec2Title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{dict.guideSec2Body}</p>
          </article>

          <article className="space-y-2.5">
            <h3 className="text-base font-semibold text-slate-900">{dict.guideSec3Title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{dict.guideSec3Body}</p>
          </article>
        </div>
      </section>

      <section id="faq" className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 print-clean-card">
        <h2 className="text-xl font-bold text-slate-900 mb-4">{dict.faqTitle}</h2>

        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {dict.faqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={idx} className="py-3.5">
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-start py-1 cursor-pointer group"
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed pe-6">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-slate-50 border border-[#E2E8F0] rounded-xl p-5 sm:p-6 print-clean-card">
        <p className="text-xs text-slate-600 leading-relaxed">{dict.disclaimerText}</p>
      </section>
    </div>
  );
};
