import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface HiresChartProps {
  data: { month: string; hires: number }[];
}

export default function HiresChart({ data }: HiresChartProps) {
  const maxValue = Math.max(...data.map(item => item.hires), 1);

  return (
    <Card className="material-card">
      <CardHeader>
        <CardTitle>Hires Over Time</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-end space-x-2 h-40">
            {data.map((item, index) => {
              const height = (item.hires / maxValue) * 100;
              return (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div 
                    className="bg-primary rounded-t w-full transition-all duration-500 flex items-end justify-center pb-1 chart-bar"
                    style={{ height: `${height}%` }}
                  >
                    <span className="text-primary-foreground text-xs font-medium">{item.hires}</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-2">
                    {item.month}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
