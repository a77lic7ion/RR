import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface StatusChartProps {
  data: { [key: string]: number };
}

export default function StatusChart({ data }: StatusChartProps) {
  const entries = Object.entries(data);
  const maxValue = Math.max(...entries.map(([_, value]) => value));

  return (
    <Card className="material-card">
      <CardHeader>
        <CardTitle>Candidates by Status</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {entries.map(([status, count]) => {
            const percentage = maxValue > 0 ? (count / maxValue) * 100 : 0;
            return (
              <div key={status} className="flex items-center space-x-4">
                <div className="w-20 text-sm text-muted-foreground font-medium">{status}</div>
                <div className="flex-1 bg-secondary rounded-full h-8">
                  <div 
                    className="bg-primary h-8 rounded-full flex items-center justify-end pr-3 chart-bar"
                    style={{ width: `${percentage}%` }}
                  >
                    <span className="text-primary-foreground text-sm font-medium">{count}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
