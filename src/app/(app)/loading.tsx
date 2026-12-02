import { Skeleton } from "@/components/skeleton";

export default function AppLoading() {
  return (
    <div className="container-page py-10">
      <Skeleton className="h-8 w-52" />
      <Skeleton className="mt-4 h-4 w-80 max-w-full" />
      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="card p-6">
            <Skeleton className="h-12 w-12 rounded-2xl" />
            <Skeleton className="mt-5 h-6 w-2/3" />
            <Skeleton className="mt-3 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-4/5" />
            <Skeleton className="mt-6 h-10 w-full rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
