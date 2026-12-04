import { Skeleton } from "@/components/ui/skeleton";

export const TabsSkeleton = () => {
  return (
    <div>
      <Skeleton className="w-full h-8 rounded-xl" />

      <div className="mx-25 my-8 gap-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6">
        {Array.from({ length: 9 }, (_, index) => (
          <div key={index}>
            <Skeleton className="w-full h-32 rounded-xl" />
            <Skeleton className="mt-2 w-full h-7" />
            <Skeleton className="mt-2 w-20 h-7" />
            <Skeleton className="block mx-auto mt-2 w-32 h-10" />
          </div>
        ))}
      </div>
    </div>
  );
};
