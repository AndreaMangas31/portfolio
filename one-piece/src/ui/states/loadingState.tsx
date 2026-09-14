export const LoadingState = ({ label = "Loading..." }: { label?: string }) => (
  <div className="min-h-[40vh] flex flex-col items-center justify-center gap-4 text-white">
    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white" />
    <p className="text-white/80">{label}</p>
  </div>
);

export const PageLoadingState = () => (
  <div className="min-h-screen bg-oceanBlue-900 flex items-center justify-center">
    <LoadingState />
  </div>
);
