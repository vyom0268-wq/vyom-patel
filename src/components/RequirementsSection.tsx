import React, { useState } from 'react';
import { CheckSquare, Square, RotateCcw, FileCheck2, ArrowRight } from 'lucide-react';
import { DOCUMENT_REQUIREMENTS } from '../data/globalSellingData';

interface RequirementsSectionProps {
  onStartSelling: () => void;
}

export const RequirementsSection: React.FC<RequirementsSectionProps> = ({
  onStartSelling,
}) => {
  const [checkedIds, setCheckedIds] = useState<string[]>(['pan-id', 'business-info']);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const progressPercent = Math.round(
    (checkedIds.length / DOCUMENT_REQUIREMENTS.length) * 100
  );

  return (
    <section
      id="requirements"
      className="py-16 lg:py-24 bg-[#F7F5F0] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Summary & Readiness Meter */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs font-semibold text-orange-600 tracking-wide">
              Seller Registration Requirements
            </p>
            <h2
              className="mt-2 font-display font-bold text-navy-900 tracking-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              Documents Needed Before You Register
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Preparing accurate Indian business, banking, and export documentation ahead of time
              keeps seller account verification straightforward.
            </p>

            <div className="mt-8 bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <FileCheck2 className="w-5 h-5 text-orange-600" aria-hidden="true" />
                  <span className="text-sm font-semibold text-navy-900">
                    Document Readiness Check
                  </span>
                </div>
                <span className="font-mono text-sm font-semibold text-navy-900 tabular-nums">
                  {checkedIds.length} / {DOCUMENT_REQUIREMENTS.length}
                </span>
              </div>

              <div
                className="mt-3 w-full h-2 bg-slate-100 rounded-full overflow-hidden"
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Document readiness progress"
              >
                <div
                  className="h-full bg-orange-600 transition-transform duration-200 origin-left"
                  style={{ transform: `scaleX(${progressPercent / 100})` }}
                />
              </div>

              <p className="mt-3 text-xs text-slate-600">
                {checkedIds.length === DOCUMENT_REQUIREMENTS.length
                  ? 'All 8 core documents checked. Your business is prepared to initiate registration.'
                  : 'Check off each document on the right to assess your registration readiness.'}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onStartSelling}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold text-[#161E27] bg-[#FF6200] hover:bg-[#E55800] rounded-full transition-colors min-h-[40px]"
                >
                  <span>Proceed to Registration</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setCheckedIds([])}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium text-slate-600 hover:text-navy-900 transition-colors min-h-[40px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Interactive 8-Item Document Checklist */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {DOCUMENT_REQUIREMENTS.map((doc, index) => {
              const checked = checkedIds.includes(doc.id);
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => toggleItem(doc.id)}
                  aria-pressed={checked}
                  className={`text-left rounded-xl border p-5 transition-colors flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 ${
                    checked
                      ? 'bg-white border-navy-900'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                        0{index + 1}
                      </span>
                      {checked ? (
                        <CheckSquare
                          className="w-5 h-5 text-orange-600 shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <Square
                          className="w-5 h-5 text-slate-300 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold text-navy-900">
                      {doc.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {doc.summary}
                    </p>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500 leading-snug">
                    {doc.indianContext}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
