
export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-white
      "
    >
      <div className="flex flex-col items-center">

        {/* BRAND */}
        <h1
          className="
            mb-6
            text-2xl font-bold
            tracking-[0.25em]
            text-[var(--color-foreground)]
          "
        >
          AUREN
          <span className="text-[var(--color-brand)]">
            .
          </span>
        </h1>

        {/* SPINNER */}
        <div
          aria-hidden="true"
          className="
            h-7 w-7
            rounded-full
            border-2
            border-[var(--color-brand-soft)]
            border-t-[var(--color-brand)]
            animate-spin
            motion-reduce:animate-none
          "
        />

        {/* LOADING TEXT */}
        <p
          className="
            mt-4
            text-[10px]
            font-medium
            uppercase
            tracking-[0.3em]
            text-[var(--color-muted)]
          "
        >
          Loading
        </p>

      </div>
    </div>
  );
}
