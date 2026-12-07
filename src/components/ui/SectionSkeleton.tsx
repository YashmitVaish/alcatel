export function SectionSkeleton() {
  return (
    <div aria-hidden className="container-x section-y">
      <div className="type-h3 w-40 animate-pulse rounded bg-line-light" />
      <div className="mt-6 h-12 w-2/3 animate-pulse rounded bg-line-light" />
      <div className="mt-10 h-64 animate-pulse rounded-[6px] bg-line-light" />
    </div>
  );
}
