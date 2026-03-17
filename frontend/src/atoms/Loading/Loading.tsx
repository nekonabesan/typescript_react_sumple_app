type LoadingProps = {
  lines?: number;
};

export default function Loading({ lines = 6 }: LoadingProps) {
  return (
    <div className="animate-pulse space-y-3">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="h-4 rounded bg-slate-200" />
      ))}
    </div>
  );
}