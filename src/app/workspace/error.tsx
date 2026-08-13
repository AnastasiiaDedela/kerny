'use client';

import { useEffect } from 'react';

export default function WorkspaceError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="rounded-[10px] bg-white/[0.04] p-6">
      <p className="text-base leading-[19px] font-semibold text-white">Something went wrong</p>
      <p className="mt-2 text-sm leading-[17px] text-white/50">An error occurred on our end. Please try again.</p>
      <button
        type="button"
        onClick={reset}
        className="mt-4 h-10 rounded-[8px] bg-white/[0.06] px-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
      >
        Try again
      </button>
    </div>
  );
}
