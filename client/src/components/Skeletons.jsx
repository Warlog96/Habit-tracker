/**
 * SkeletonLoader - loading placeholder components
 * Used while data is being fetched to prevent layout shift
 */

export function CardSkeleton() {
    return (
        <div className="bg-card border border-subtle rounded-2xl p-5 animate-pulse">
            <div className="flex items-center gap-4">
                <div className="w-7 h-7 rounded-full bg-[var(--border)]" />
                <div className="flex-1 space-y-2">
                    <div className="h-4 w-32 rounded-lg bg-[var(--border)]" />
                    <div className="h-3 w-20 rounded-lg bg-[var(--border)]" />
                </div>
            </div>
        </div>
    );
}

export function HeatmapSkeleton() {
    return (
        <div className="space-y-3">
            <div className="h-4 w-28 rounded-lg bg-[var(--border)] animate-pulse" />
            <div className="grid grid-cols-10 gap-1.5">
                {Array.from({ length: 30 }).map((_, i) => (
                    <div
                        key={i}
                        className="aspect-square rounded-md bg-[var(--border)] animate-pulse"
                        style={{ animationDelay: `${i * 30}ms` }}
                    />
                ))}
            </div>
        </div>
    );
}

export function MoodSkeleton() {
    return (
        <div className="space-y-3 animate-pulse">
            <div className="h-4 w-36 rounded-lg bg-[var(--border)]" />
            <div className="flex gap-3 justify-between">
                {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="flex flex-col items-center gap-2 flex-1">
                        <div className="w-10 h-10 rounded-full bg-[var(--border)]" />
                    </div>
                ))}
            </div>
        </div>
    );
}

export function DashboardSkeleton() {
    return (
        <div className="space-y-6">
            <MoodSkeleton />
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
            <HeatmapSkeleton />
        </div>
    );
}
