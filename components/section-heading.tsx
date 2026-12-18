export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <p className={`eyebrow ${light ? "!text-mint" : ""}`}>{eyebrow}</p>
      <h2
        className={`mt-5 text-3xl font-semibold leading-[1.06] tracking-[-.055em] sm:mt-6 sm:text-5xl lg:text-[58px] ${light ? "text-white" : "text-ink"}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 max-w-2xl text-[15px] leading-7 sm:mt-6 sm:leading-8 ${light ? "text-white/65" : "text-muted"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
