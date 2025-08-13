import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Edit } from "lucide-react";
import type { Candidate } from "@shared/schema";

interface CandidateCardProps {
  candidate: Candidate;
  onEdit: (candidate: Candidate) => void;
  onView: (candidate: Candidate) => void;
}

const getStatusColor = (status: string) => {
  const colors = {
    'New': 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
    'Screening': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300',
    'Interviewing': 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300',
    'Hired': 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
    'Rejected': 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
  };
  return colors[status as keyof typeof colors] || colors['New'];
};

const getStatusFlag = (status: string) => {
  const flags = {
    'New': 'bg-blue-500 border-blue-600',
    'Screening': 'bg-yellow-500 border-yellow-600',
    'Interviewing': 'bg-purple-500 border-purple-600',
    'Hired': 'bg-green-500 border-green-600',
    'Rejected': 'bg-red-500 border-red-600'
  };
  return flags[status as keyof typeof flags] || flags['New'];
};

export default function CandidateCard({ candidate, onEdit, onView }: CandidateCardProps) {
  return (
    <Card className="material-card hover:scale-105 transition-transform duration-200 relative overflow-hidden group">
      {/* Status Flag - Corner Triangle */}
      <div className={`absolute top-0 right-0 w-16 h-16 ${getStatusFlag(candidate.status)} border-2 border-white shadow-lg z-10`}
           style={{ clipPath: 'polygon(100% 0%, 0% 0%, 100% 100%)' }}>
        <div className="absolute top-2 right-2 w-2 h-2 bg-white rounded-full opacity-90"></div>
      </div>
      
      {/* Status Flag Label - Visible on Hover */}
      <div className="absolute top-4 right-4 bg-black/75 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20 whitespace-nowrap">
        {candidate.status}
      </div>
      
      <CardContent className="p-6">
        <div className="text-center space-y-4">
          {/* Profile picture */}
          <div className="w-20 h-20 mx-auto">
            {candidate.photo ? (
              <img 
                src={candidate.photo} 
                alt={`${candidate.name} profile`}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <div className="w-full h-full rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary text-xl font-bold">
                  {candidate.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </span>
              </div>
            )}
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-foreground">{candidate.name}</h3>
            <p className="text-muted-foreground text-sm">{candidate.job}</p>
            <p className="text-muted-foreground text-xs mt-1">{candidate.email}</p>
          </div>
          
          <div className="flex justify-center">
            <Badge className={`status-badge ${getStatusColor(candidate.status)}`}>
              {candidate.status}
            </Badge>
          </div>
          
          <div className="flex justify-center space-x-2 pt-2">
            <Button size="sm" variant="outline" onClick={() => onEdit(candidate)}>
              <Edit className="w-4 h-4" />
            </Button>
            <Button size="sm" onClick={() => onView(candidate)}>
              <Eye className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
