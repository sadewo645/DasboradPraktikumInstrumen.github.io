import { AlertTriangle } from "lucide-react";

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="card-glass flex flex-col items-center gap-3 p-8 text-center">
      <AlertTriangle className="h-8 w-8 text-rose-400" />
      <h3 className="text-lg font-semibold">Data belum bisa dimuat</h3>
      <p className="max-w-xl text-sm text-slate-600">{message}</p>
    </div>
  );
}
