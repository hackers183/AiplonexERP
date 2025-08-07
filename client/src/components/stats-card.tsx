import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowUpIcon, ArrowDownIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative";
  icon: React.ComponentType<any>;
  iconColor?: string;
  iconBg?: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function StatsCard({
  title,
  value,
  change,
  changeType = "positive",
  icon: Icon,
  iconColor = "text-primary",
  iconBg = "bg-primary/10",
  className,
  style,
}: StatsCardProps) {
  return (
    <Card className={cn("glass shadow-modern hover:shadow-modern-lg transition-all duration-300 hover:scale-[1.02]", className)} style={style}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <div className="flex items-baseline space-x-2">
              <p className="text-2xl font-bold text-foreground">{value}</p>
              {change && (
                <span
                  className={cn(
                    "flex items-center text-xs font-medium",
                    changeType === "positive"
                      ? "text-emerald-600"
                      : "text-red-600"
                  )}
                >
                  {changeType === "positive" ? (
                    <ArrowUpIcon className="h-3 w-3 mr-1" />
                  ) : (
                    <ArrowDownIcon className="h-3 w-3 mr-1" />
                  )}
                  {change}
                </span>
              )}
            </div>
          </div>
          <div className={cn("p-3 rounded-xl", iconBg)}>
            <Icon className={cn("h-6 w-6", iconColor)} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}