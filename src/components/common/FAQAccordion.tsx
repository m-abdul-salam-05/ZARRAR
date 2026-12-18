import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { FaqItem } from '../../data/products';
import { cn } from '../../utils/format';

interface FAQAccordionProps {
  items: FaqItem[];
  defaultOpenId?: string;
}

export function FAQAccordion({ items, defaultOpenId }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#E4DFD6] border-t border-b border-[#E4DFD6]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#7D6344] cursor-pointer"
            >
              <span className="text-[15px] md:text-base font-medium text-[#181715]">
                {item.question}
              </span>
              <ChevronDown
                className={cn(
                  'w-4 h-4 shrink-0 text-[#706A61] transition-transform duration-200',
                  isOpen && 'rotate-180 text-[#181715]'
                )}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 pr-8 text-[14px] md:text-[15px] leading-relaxed text-[#544F48] max-w-3xl">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
