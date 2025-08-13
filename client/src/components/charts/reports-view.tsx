import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, TrendingUp, Users, DollarSign, Clock } from "lucide-react";
import { api } from "@/lib/api";
import StatusChart from "./status-chart";
import HiresChart from "./hires-chart";

export default function ReportsView() {
  const { data: candidates = [] } = useQuery({
    queryKey: ["/api/candidates"],
    queryFn: () => api.candidates.getAll(),
  });

  // Calculate status distribution
  const statusData = candidates.reduce((acc, candidate) => {
    acc[candidate.status] = (acc[candidate.status] || 0) + 1;
    return acc;
  }, {} as { [key: string]: number });

  // Mock hires over time data
  const hiresData = [
    { month: 'Jan', hires: 3 },
    { month: 'Feb', hires: 5 },
    { month: 'Mar', hires: 2 },
    { month: 'Apr', hires: 7 },
    { month: 'May', hires: 4 },
    { month: 'Jun', hires: 6 },
  ];

  const keyMetrics = [
    { label: 'Average Time to Hire', value: '18 days', icon: Clock },
    { label: 'Success Rate', value: '67%', icon: TrendingUp },
    { label: 'Active Recruiters', value: '8', icon: Users },
    { label: 'Cost per Hire', value: '$3,200', icon: DollarSign },
  ];

  const topSources = [
    { source: 'LinkedIn', hires: 15, percentage: 45 },
    { source: 'Indeed', hires: 8, percentage: 24 },
    { source: 'Referrals', hires: 6, percentage: 18 },
    { source: 'Company Website', hires: 4, percentage: 13 }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-foreground">Reports</h2>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StatusChart data={statusData} />
        <HiresChart data={hiresData} />

        {/* Key Metrics */}
        <Card className="material-card">
          <CardHeader>
            <CardTitle>Key Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {keyMetrics.map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <div key={index} className="flex justify-between items-center p-3 rounded-lg hover:bg-accent/50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <Icon className="w-5 h-5 text-primary" />
                      <span className="text-muted-foreground">{metric.label}</span>
                    </div>
                    <span className="font-semibold text-foreground">{metric.value}</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Top Sources */}
        <Card className="material-card">
          <CardHeader>
            <CardTitle>Top Performing Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topSources.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-accent/50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-foreground font-medium">{item.source}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-foreground font-medium">{item.hires} hires</div>
                    <div className="text-xs text-muted-foreground">{item.percentage}%</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
