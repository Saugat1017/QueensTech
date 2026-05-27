interface PageBannerProps {
  title: string;
  subtitle?: string;
  image: string;
  breadcrumb?: string;
}

export default function PageBanner({ title, subtitle, image, breadcrumb }: PageBannerProps) {
  return (
    <div className="relative h-72 lg:h-96 mt-20 overflow-hidden">
      <img
        src={image}
        alt={title}
        className="absolute inset-0 img-cover"
      />
      <div className="absolute inset-0 page-banner-overlay" />
      <div className="relative h-full max-w-7xl mx-auto px-6 lg:px-8 flex flex-col justify-end pb-12">
        {breadcrumb && (
          <p className="text-xs font-semibold uppercase tracking-[0.15em] mb-3" style={{ color: '#D4A030' }}>
            {breadcrumb}
          </p>
        )}
        <h1 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3">{title}</h1>
        {subtitle && (
          <p className="text-base lg:text-lg max-w-xl" style={{ color: 'rgba(255,255,255,0.75)' }}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
