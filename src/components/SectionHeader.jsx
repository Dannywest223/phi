export default function SectionHeader({ label, title, subtitle, center = false }) {
    return (
      <div className={center ? "text-center max-w-3xl mx-auto mb-14" : "max-w-3xl mb-12"}>
        {label && (
          <span className="text-primary font-semibold uppercase tracking-wide text-sm">
            {label}
          </span>
        )}
        {title && (
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
            {title}
          </h2>
        )}
        {subtitle && <p className="text-gray-600 text-lg">{subtitle}</p>}
      </div>
    );
  }