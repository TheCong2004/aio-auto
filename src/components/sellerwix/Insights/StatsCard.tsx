import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Clock, Package, Truck } from "lucide-react";

interface StatsCardProps {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  description: string;
  color?: "red" | "yellow" | "blue";
}

const colorClasses = {
  red: "bg-red-50 text-red-600",
  yellow: "bg-yellow-50 text-yellow-600",
  blue: "bg-blue-50 text-blue-600",
};

export const InsightsStatsCard: React.FC<StatsCardProps> = ({
  icon,
  label,
  value,
  description,
  color = "blue",
}) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{label}</CardTitle>
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};

export const InsightsStatsGrid: React.FC = () => {
  const stats = [
    {
      icon: <Truck className="w-5 h-5" />,
      label: "LATE SHIPMENT",
      value: 0,
      description: "Not delivered within 14 days",
      color: "blue" as const,
    },
    {
      icon: <Clock className="w-5 h-5" />,
      label: "OUTDATE",
      value: 0,
      description: "Exceeded 14 days before InTransit",
      color: "yellow" as const,
    },
    {
      icon: <Package className="w-5 h-5" />,
      label: "UNDELIVERED",
      value: 0,
      description: "Current month undelivered",
      color: "red" as const,
    },
    {
      icon: <AlertTriangle className="w-5 h-5" />,
      label: "ALERTS",
      value: 0,
      description: "Flagged shipments requiring attention",
      color: "red" as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <InsightsStatsCard key={stat.label} {...stat} />
      ))}
    </div>
  );
};
