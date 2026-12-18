import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SITE_CONFIG.announcements.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, []);

  if (dismissed) return null;

  return (
    <div className="relative bg-[#181715] text-[#FAF9F6] text-[12px] tracking-[0.02em]">
      <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-center px-10">
        <p className="truncate text-center font-normal">
          {SITE_CONFIG.announcements[index]}
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="absolute right-3 flex h-7 w-7 items-center justify-center text-[#CEC6B9] transition-colors hover:text-[#FAF9F6] cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
