import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { haptic } from '../../utils/haptics';

export interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string;
}

/** Accessible collapsible Accordion for FAQs, tips, and settings groups. */
export function Accordion({ items, defaultOpenId }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  return (
    <div className="flex flex-col gap-2">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="overflow-hidden rounded-xl bg-white/[0.04] ring-1 ring-white/[0.08]"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => {
                haptic(6);
                setOpenId(isOpen ? null : item.id);
              }}
              className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-xs font-semibold text-white transition hover:bg-white/[0.05]"
            >
              <span>{item.title}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-amber-300 transition-transform ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="border-t border-[var(--border-subtle)] px-3 py-2.5 text-xs leading-relaxed text-slate-300">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
