export function ProductCardsSkeleton({ num = 3 }: { num?: number }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {[...Array(num)].map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-square bg-gray-200 rounded-lg" />
          <div className="h-4 bg-gray-200 rounded mt-2" />
          <div className="h-4 bg-gray-200 rounded mt-1 w-2/3" />
        </div>
      ))}
    </div>
  );
}
