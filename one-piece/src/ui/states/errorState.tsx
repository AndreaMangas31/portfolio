export const ErrorState = ({
  error,
  compact = false,
}: {
  error: unknown;
  compact?: boolean;
}) => {
  const message =
    error instanceof Error ? error.message : "Could not load data.";

  return (
    <div
      className={`${compact ? "py-12" : "min-h-screen"} bg-oceanBlue-900 flex items-center justify-center px-6`}
    >
      <div className="text-white text-center">
        <h2 className="text-2xl font-bold mb-2">Something went wrong</h2>
        <p className="text-white/80">{message}</p>
      </div>
    </div>
  );
};
