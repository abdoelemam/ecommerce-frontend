import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function ProductCardSkeleton() {
  return (
    <Card className="flex flex-col overflow-hidden shadow-lg shadow-primary/5 bg-background/50 border-border/50">
      <Skeleton className="aspect-square w-full rounded-none" />
      <div className="p-4 space-y-4">
        <div className="flex justify-between items-start">
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-5 w-12 rounded-full" />
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
        <div className="pt-2">
            <Skeleton className="h-7 w-24" />
        </div>
        <div className="pt-2">
          <Skeleton className="h-10 w-full rounded-xl" />
        </div>
      </div>
    </Card>
  );
}
