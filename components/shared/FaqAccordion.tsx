'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@/types/calculator';

export function FaqAccordion({
  faqs,
  heading = 'Frequently Asked Questions',
  id = 'faqs',
}: {
  faqs: FaqItem[];
  heading?: string;
  id?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id={id} aria-labelledby="faq-heading" className="scroll-mt-20 space-y-4">
      <h2 id="faq-heading" className="font-display text-2xl font-bold tracking-tight text-[#2F3432]">
        {heading}
      </h2>
      <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `faq-panel-${idx}`;
          return (
            <div key={faq.question}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#2F3432] transition-colors hover:bg-slate-50 sm:text-base"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              <div
                id={panelId}
                className={
                  isOpen
                    ? 'px-5 pb-4 text-sm leading-relaxed text-slate-600'
                    : 'hidden px-5 pb-4 text-sm leading-relaxed text-slate-600'
                }
              >
                {faq.answer}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
