export function CardSkeleton() {
  return <div className="card p-5 animate-pulse"><div className="h-4 w-24 bg-gray-200 dark:bg-gray-800 rounded" /><div className="h-8 w-32 bg-gray-200 dark:bg-gray-800 rounded mt-3" /></div>;
}

export function TableSkeleton({ rows = 5 }) {
  return (
    <div className="card p-4 animate-pulse space-y-3">
      {Array.from({ length: rows }).map((_, i) => <div key={i} className="h-10 bg-gray-100 dark:bg-gray-800 rounded" />)}
    </div>
  );
}
