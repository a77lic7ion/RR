import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Briefcase, Calendar, TrendingUp, UserPlus, Clock, Plus } from "lucide-react";
import Sidebar from "@/components/layout/sidebar";
import { api } from "@/lib/api";

export default function Dashboard() {
  const { data: metrics, isLoading } = useQuery({
    queryKey: ["/api/dashboard/metrics"],
    queryFn: () => api.dashboard.getMetrics(),
  });

  const metricCards = [
    { 
      label: 'Total Candidates', 
      value: metrics?.totalCandidates || 0, 
      icon: Users, 
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    { 
      label: 'Open Positions', 
      value: metrics?.openPositions || 0, 
      icon: Briefcase, 
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    { 
      label: 'Interviews This Week', 
      value: metrics?.interviewsThisWeek || 0, 
      icon: Calendar, 
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    { 
      label: 'Hires This Month', 
      value: metrics?.hiresThisMonth || 0, 
      icon: TrendingUp, 
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
  ];

  const recentActivity = [
    { id: 1, action: "New candidate application received", timestamp: "2 hours ago" },
    { id: 2, action: "Interview scheduled for tomorrow", timestamp: "4 hours ago" },
    { id: 3, action: "Job posting published", timestamp: "1 day ago" },
    { id: 4, action: "Candidate status updated", timestamp: "2 days ago" },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Sidebar />
        <div className="lg:ml-72 pt-16 lg:pt-0">
          <main className="p-6">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded w-48 mb-6"></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-32 bg-muted rounded-xl"></div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      
      {/* Main Content */}
      <div className="lg:ml-72 pt-16 lg:pt-0">
        <main className="p-6 animate-fade-in">
          <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <h2 className="text-3xl font-bold text-foreground">Dashboard</h2>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" size="sm">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Export Data
                </Button>
                <Button size="sm">
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add Candidate
                </Button>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {metricCards.map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <Card key={index} className="material-card hover:scale-105 cursor-pointer animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-muted-foreground text-sm font-medium">{metric.label}</p>
                          <p className="text-3xl font-bold text-foreground mt-2">{metric.value}</p>
                        </div>
                        <div className={`${metric.bgColor} p-3 rounded-xl`}>
                          <Icon className={`w-6 h-6 ${metric.color}`} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Quick Actions */}
              <Card className="material-card">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-foreground">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start h-12 ripple-effect">
                    <UserPlus className="w-5 h-5 mr-3" />
                    <span className="font-medium">Add New Candidate</span>
                  </Button>
                  <Button variant="outline" className="w-full justify-start h-12 ripple-effect">
                    <Clock className="w-5 h-5 mr-3" />
                    <span className="font-medium">Schedule Interview</span>
                  </Button>
                  <Button variant="outline" className="w-full justify-start h-12 ripple-effect">
                    <Plus className="w-5 h-5 mr-3" />
                    <span className="font-medium">Post New Job</span>
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card className="material-card">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-foreground">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-accent/50 transition-colors">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <div className="flex-1 min-w-0">
                          <p className="text-foreground text-sm font-medium">{activity.action}</p>
                          <p className="text-muted-foreground text-xs mt-1">{activity.timestamp}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>

      {/* Floating Action Button */}
      <Button className="material-fab lg:hidden">
        <Plus className="w-6 h-6" />
      </Button>
    </div>
  );
}
