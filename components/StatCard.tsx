interface StatCardProps {
  title: string;
  value: string;
  description?: string;
  icon?: string;
  className?: string;
  variant?: 'default' | 'kit';
}

export default function StatCard({ title, value, description, icon, className = '', variant = 'default' }: StatCardProps) {
  if (variant === 'kit') {
    return (
      <div className={`kit-glass kit-p-5 kit-hover-lift kit-animate-scale-in ${className}`}>
        <div className="kit-flex kit-items-center kit-gap-3">
          {icon && <span className="kit-text-2xl">{icon}</span>}
          <div>
            <div className="kit-text-xs kit-text-white-60 kit-uppercase">{title}</div>
            <div className="kit-text-2xl kit-font-extrabold kit-text-white kit-count-up">{value}</div>
            {description && <div className="kit-text-xs kit-text-white-60">{description}</div>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 border border-gray-200 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {icon && <span className="text-2xl">{icon}</span>}
      </div>
      <div className="text-3xl font-bold text-blue-600 mb-2">{value}</div>
      {description && (
        <p className="text-sm text-gray-600">{description}</p>
      )}
    </div>
  );
}
