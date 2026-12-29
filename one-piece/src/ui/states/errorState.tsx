export const ErrorState = ({
  error,
  compact = false,
}: {
  error: Error;
  compact?: boolean;
}) => {
  return (
    <div
      className={`${compact ? "py-12" : "min-h-screen"} bg-paper flex items-center justify-center px-6`}
    >
      <div className="text-ink grid gap-2 text-center">
        <h2 className="text-2xl font-bold">Something went wrong</h2>
        <p className="text-ink/80">{error.message || "Could not load data."}</p>
      </div>
    </div>
  );
};
