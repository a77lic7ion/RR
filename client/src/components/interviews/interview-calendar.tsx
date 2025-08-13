import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Interview } from "@shared/schema";

interface InterviewCalendarProps {
  interviews: Interview[];
  onDateSelect?: (date: string) => void;
}

export default function InterviewCalendar({ interviews, onDateSelect }: InterviewCalendarProps) {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();

  const calendarDays = [];
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDayOfWeek; i++) {
    calendarDays.push(null);
  }
  // Add all days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  const getInterviewsForDate = (day: number | null) => {
    if (!day) return [];
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return interviews.filter(interview => interview.date === dateStr);
  };

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <Card className="material-card">
      <CardHeader>
        <CardTitle>
          {new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(currentDate)}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Calendar Header */}
        <div className="grid grid-cols-7 gap-2 mb-4">
          {weekDays.map(day => (
            <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {calendarDays.map((day, index) => {
            const dayInterviews = getInterviewsForDate(day);
            const isToday = day === currentDate.getDate();
            
            return (
              <div 
                key={index} 
                className={`min-h-20 p-2 rounded-lg border cursor-pointer transition-colors ${
                  day 
                    ? isToday 
                      ? 'bg-primary/10 border-primary/30 hover:bg-primary/20' 
                      : 'bg-card border-border hover:bg-accent/50'
                    : 'border-transparent'
                }`}
                onClick={() => day && onDateSelect?.(
                  `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
                )}
              >
                {day && (
                  <>
                    <div className={`text-sm font-medium ${isToday ? 'text-primary font-bold' : 'text-foreground'}`}>
                      {day}
                    </div>
                    <div className="space-y-1 mt-1">
                      {dayInterviews.slice(0, 2).map((interview, idx) => (
                        <div key={idx} className="bg-primary text-primary-foreground text-xs p-1 rounded truncate">
                          {interview.time} - {interview.candidateName}
                        </div>
                      ))}
                      {dayInterviews.length > 2 && (
                        <div className="text-xs text-muted-foreground">
                          +{dayInterviews.length - 2} more
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
