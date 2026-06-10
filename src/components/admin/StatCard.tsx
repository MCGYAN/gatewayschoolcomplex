import { type LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  icon: LucideIcon;
  color?: string;
}

export function StatCard({
  label,
  value,
  change,
  icon: Icon,
  color = "bg-primary/10 text-primary",
}: StatCardProps) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg shadow-navy/5 ring-1 ring-navy/5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-text">{label}</p>
          <p className="mt-1 font-display text-3xl font-bold text-navy">
            {value}
          </p>
          {change && (
            <p className="mt-1 text-xs font-medium text-green-600">{change}</p>
          )}
        </div>
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}
        >
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}
