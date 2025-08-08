export default function CategorySkeleton() {
  return (
    <div className="flex gap-4 py-4 px-6">
      <div className="flex flex-col gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-4 w-40 bg-muted rounded" />
        ))}
      </div>
    </div>
  );
}
