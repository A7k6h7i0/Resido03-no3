type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
};

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center max-w-2xl mx-auto" : ""}`}>
      <h2
        className={`text-[28px] md:text-[32px] font-semibold mb-3 ${
          light ? "text-white" : "text-heading"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-[15px] leading-relaxed ${light ? "text-white/80" : "text-body"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
