import Link from 'next/link';

export default function WorkspaceNotFound() {
  return (
    <div className="rounded-[10px] bg-white/[0.04] p-6">
      <p className="text-base leading-[19px] font-semibold text-white">Page not found</p>
      <p className="mt-2 text-sm leading-[17px] text-white/50">
        This page doesn&apos;t exist or has been removed.
      </p>
      <Link
        href="/workspace"
        className="mt-4 inline-flex h-10 items-center rounded-[8px] bg-white/[0.06] px-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
      >
        Go to workspace
      </Link>
    </div>
  );
}
