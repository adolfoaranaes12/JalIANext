interface StatCardProps {
  title: string;
  value: string;
  description?: string;
  icon?: string;
  className?: string;
}

export default function StatCard({ title, value, description, icon, className = '' }: StatCardProps) {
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
