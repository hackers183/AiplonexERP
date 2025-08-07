import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative";
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
}

export default function StatsCard({
  title,
  value,
  change,
  changeType,
  icon: Icon,
  iconColor,
  iconBg,
}: StatsCardProps) {
  return (
    <Card className="overflow-hidden shadow">
      <CardContent className="p-5">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className={`w-8 h-8 ${iconBg} rounded-md flex items-center justify-center`}>
              <Icon className={`w-5 h-5 ${iconColor}`} />
            </div>
          </div>
          <div className="ml-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-slate-500 truncate">{title}</dt>
              <dd className="text-lg font-medium text-slate-900">{value}</dd>
            </dl>
          </div>
        </div>
      </CardContent>
      {change && (
        <div className="bg-slate-50 px-5 py-3">
          <div className="text-sm">
            <span
              className={`font-medium ${
                changeType === "positive" ? "text-accent" : "text-red-600"
              }`}
            >
              {change}
            </span>
            <span className="text-slate-500"> from last month</span>
          </div>
        </div>
      )}
    </Card>
  );
}
