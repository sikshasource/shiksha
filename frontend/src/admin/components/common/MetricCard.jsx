import { TrendingUp, TrendingDown } from "lucide-react";
import Surface from "../../../components/ui/Surface";

export default function MetricCard({ title, value, icon: Icon, trend, trendValue, subtitle }) {
  return (
    <Surface className="admin-metric">
      <div className="flex items-center justify-between gap-2 text-slate-600 text-sm font-semibold">
        <h3>{title}</h3>
        {Icon && <Icon className="shrink-0" size={18} aria-hidden="true" />}
      </div>
      <p className="mt-2 text-3xl font-extrabold tabular-nums tracking-tight text-slate-900">{value}</p>
      {(subtitle || trendValue) && (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-600">
          {trendValue && (
            <span className={`inline-flex items-center gap-1 font-semibold ${trend === "down" ? "text-red-700" : "text-emerald-700"}`}>
              {trend === "down" ? <TrendingDown size={14} aria-hidden="true" /> : <TrendingUp size={14} aria-hidden="true" />}
              {trendValue}
            </span>
          )}
          {subtitle && <span>{subtitle}</span>}
        </div>
      )}
    </Surface>
  );
}
