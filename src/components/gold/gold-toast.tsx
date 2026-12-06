'use client';

import { useStore } from '@/context/store-context';

export function GoldToast() {
  const { toastMessage } = useStore();

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed bottom-6 left-5 z-[95] rounded-lg border border-[#f5b301]/50 bg-[#0b1f3a] px-4 py-2.5 text-xs font-semibold text-white shadow-xl transition-[transform,opacity] duration-200 [transition-timing-function:var(--ease-out)] ${
        toastMessage ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      }`}
    >
      {toastMessage}
    </div>
  );
}
