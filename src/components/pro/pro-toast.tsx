'use client';

import { useStore } from '@/context/store-context';

export function ProToast() {
  const { toastMessage } = useStore();

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed bottom-6 left-5 z-[95] rounded border border-[#1d4ed8]/40 bg-[#16202a] px-4 py-2 text-xs font-semibold text-white shadow-xl transition-[transform,opacity] duration-200 [transition-timing-function:var(--ease-out)] ${
        toastMessage ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      }`}
    >
      {toastMessage}
    </div>
  );
}
