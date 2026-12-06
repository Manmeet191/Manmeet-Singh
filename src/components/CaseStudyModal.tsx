import { useEffect } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import type { CaseStudy } from '../data/studioData';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onRequestSimilar: (businessType: string) => void;
}

export function CaseStudyModal({
  study,
  onClose,
  onRequestSimilar,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111110]/65 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg bg-[#f7f3ee] border border-[#111110]/20 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-6 border-b border-[#111110]/15 bg-white">
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-[#59554e]">
              {study.category} · {study.location} · {study.turnaround}
            </p>
            <h3
              id="case-study-modal-title"
              className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-[#111110] mt-1"
            >
              {study.businessName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[#59554e] hover:text-[#111110] hover:bg-[#f7f3ee] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8120a]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-4">
            <div>
              <p className="font-mono text-sm font-semibold text-[#c8120a] tabular-nums">
                {study.headlineMetric}
              </p>
              <p className="text-sm text-[#3b3833] leading-relaxed mt-2">
                {study.summary}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#111110]/15">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#59554e]">
                  Before
                </p>
                <p className="text-sm text-[#111110] mt-1">
                  {study.beforeState}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#59554e]">
                  What Changed
                </p>
                <p className="text-sm text-[#111110] mt-1">
                  {study.afterChange}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#111110] mb-3">
              Measured Speed & Conversion Breakdown
            </h4>
            <div className="overflow-hidden rounded-md border border-[#111110]/15">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#ede7df] border-b border-[#111110]/15 text-xs font-semibold uppercase tracking-wide text-[#59554e]">
                  <tr>
                    <th className="py-2.5 px-4">Metric</th>
                    <th className="py-2.5 px-4">Previous Site</th>
                    <th className="py-2.5 px-4 text-[#111110]">
                      New Mobile Build
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#111110]/10 bg-white">
                  {study.breakdown.map((row) => (
                    <tr key={row.metric}>
                      <td className="py-2.5 px-4 text-[#3b3833]">
                        {row.metric}
                      </td>
                      <td className="py-2.5 px-4 font-mono tabular-nums text-[#59554e]">
                        {row.before}
                      </td>
                      <td className="py-2.5 px-4 font-mono tabular-nums font-semibold text-[#c8120a]">
                        {row.after}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#111110] mb-2">
              Mobile-Friendly Architecture
            </h4>
            <ul className="space-y-2">
              {study.mobileFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm text-[#3b3833]"
                >
                  <Check className="w-4 h-4 text-[#c8120a] shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#111110]/15">
            <p className="text-xs text-[#59554e]">
              “{study.quote}” — {study.quoteAuthor}
            </p>
            <button
              type="button"
              onClick={() => onRequestSimilar(study.category)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#c8120a] text-[#f7f3ee] text-sm font-semibold hover:bg-[#a80f08] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8120a] focus-visible:ring-offset-2"
            >
              <span>Request a Similar Build</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
