import { Skeleton } from "@/components/ui/skeleton";

import { PageHeader } from "@/components/pages/PageHeader";

const HEIGHTS = [
  "h-56",
  "h-72",
  "h-64",
  "h-80",
  "h-60",
  "h-72",
  "h-56",
  "h-64",
];

type CardGridSkeletonProps = {
  title: string;
  subtitle: string;
  label: string;
};

export function CardGridSkeleton({
  title,
  subtitle,
  label,
}: CardGridSkeletonProps) {
  return (
    <div className="mx-auto flex w-full flex-col gap-6">
      <PageHeader title={title} subtitle={subtitle} />
      <div role="status" aria-live="polite" className="flex flex-col gap-4">
        <span className="sr-only">Loading {label}…</span>
        <Skeleton className="h-9 w-full rounded-md bg-neutral-900 sm:max-w-sm" />
        <div
          aria-hidden="true"
          className="columns-1 gap-4 pb-4 sm:columns-2 lg:columns-3 xl:columns-4"
        >
          {HEIGHTS.map((height, index) => (
            <Skeleton
              key={index}
              className={`mb-4 w-full break-inside-avoid rounded-xl bg-neutral-900 ${height}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
