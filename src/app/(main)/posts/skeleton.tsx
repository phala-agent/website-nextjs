import { Skeleton } from '@/components/ui/skeleton'

function PostCardSkeleton() {
  return (
    <div className="flex flex-col">
      <Skeleton className="aspect-[1200/630] w-full rounded-[4px]" />
      <div className="flex flex-col gap-3 pt-4">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-28" />
      </div>
    </div>
  )
}

export function ReadNextSkeleton({ title }: { title?: string }) {
  return (
    <div>
      {title ? (
        <h3 className="mb-6 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
          {title}
        </h3>
      ) : (
        <Skeleton className="mb-6 h-4 w-24" />
      )}
      <div className="grid grid-cols-1 gap-x-8 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <PostCardSkeleton
            key={`skeleton-${
              // biome-ignore lint/suspicious/noArrayIndexKey: static
              i
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export function PostNavigationSkeleton() {
  return (
    <nav className="flex flex-col gap-4 border-border border-b pb-8 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
      <div className="flex items-center gap-3">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-56" />
      </div>
      <div className="flex items-center gap-3 sm:flex-row-reverse">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-56" />
      </div>
    </nav>
  )
}
