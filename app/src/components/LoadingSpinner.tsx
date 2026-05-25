export default function LoadingSpinner() {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-warm-white">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-danish-red border-t-transparent" />
        <p className="text-[0.875rem] text-slate-blue font-medium tracking-wide">Loading...</p>
      </div>
    </div>
  );
}
