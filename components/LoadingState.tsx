export function LoadingState() {
  return (
    <div className="card-glass p-6">
      <div className="animate-pulse space-y-4">
        <div className="h-8 w-56 rounded-xl bg-slate-200" />
        <div className="grid gap-3 md:grid-cols-3">
          <div className="h-24 rounded-2xl bg-slate-200" />
          <div className="h-24 rounded-2xl bg-slate-200" />
          <div className="h-24 rounded-2xl bg-slate-200" />
        </div>
        <div className="h-64 rounded-2xl bg-slate-200" />
      </div>
    </div>
  );
}
