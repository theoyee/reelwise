import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function MovieCardSkeleton() {
  return (
    <Card className="rounded-2xl border-stone-900/10 bg-white shadow-none">
      <CardHeader className="pb-0">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-3 w-10 bg-stone-100" />
            <Skeleton className="h-6 w-3/4 bg-stone-100" />
          </div>
          <Skeleton className="h-4 w-10 shrink-0 bg-stone-100" />
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-4">
        <div className="flex gap-1.5">
          <Skeleton className="h-5 w-16 rounded-full bg-stone-100" />
          <Skeleton className="h-5 w-20 rounded-full bg-stone-100" />
        </div>

        <Skeleton className="h-4 w-5/6 bg-stone-100" />

        <div className="space-y-2 border-t border-stone-900/10 pt-3">
          <Skeleton className="h-3 w-32 bg-stone-100" />
          <Skeleton className="h-4 w-full bg-stone-100" />
          <Skeleton className="h-4 w-2/3 bg-stone-100" />
        </div>
      </CardContent>
    </Card>
  );
}