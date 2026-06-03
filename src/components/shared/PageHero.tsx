type PageHeroProps = {
  title: string;
  subtitle?: string;
  breadcrumb?: { label: string; href?: string }[];
};

export default function PageHero({ title, subtitle, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative bg-[#2540a2] py-16 md:py-20">
      <div className="absolute inset-0 bg-gradient-to-r from-[#2540a2] to-primary opacity-90" />
      <div className="container-resido relative z-10 text-center text-white">
        {breadcrumb && (
          <nav className="flex items-center justify-center gap-2 text-sm text-white/70 mb-4">
            {breadcrumb.map((item, i) => (
              <span key={item.label} className="flex items-center gap-2">
                {i > 0 && <span>/</span>}
                {item.href ? (
                  <a href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </a>
                ) : (
                  <span className="text-white">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="text-white text-3xl md:text-4xl font-semibold mb-3">{title}</h1>
        {subtitle && <p className="text-white/80 max-w-xl mx-auto">{subtitle}</p>}
      </div>
    </section>
  );
}
