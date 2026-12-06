export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="
        flex min-h-[60svh]
        w-full
        items-center justify-center
        bg-background
      "
    >
      <span
        aria-hidden="true"
        className="
          loading-spinner
          size-7
          shrink-0
          rounded-full
          border-2
          border-border
          border-t-foreground
          motion-safe:animate-spin
        "
      />
    </div>
  );
}