export default function SubcategoryGridSkeleton() {
  return (
    <div className="grid grid-cols-3 gap-4 flex-1">
      {Array.from({ length: 26 }).map((_, i) => (
        <div key={i} className="h-4 w-24 bg-muted rounded" />
      ))}
    </div>
  );
}
