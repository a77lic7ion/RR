import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Video, Edit, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import type { Interview, InsertInterview } from "@shared/schema";
import InterviewCalendar from "./interview-calendar";
import InterviewForm from "./interview-form";

export default function InterviewsView() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingInterview, setEditingInterview] = useState<Interview | null>(null);

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: interviews = [], isLoading } = useQuery({
    queryKey: ["/api/interviews"],
    queryFn: () => api.interviews.getAll(),
  });

  const createMutation = useMutation({
    mutationFn: api.interviews.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/interviews"] });
      toast({
        title: "Success",
        description: "Interview scheduled successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to schedule interview. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<InsertInterview> }) =>
      api.interviews.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/interviews"] });
      toast({
        title: "Success",
        description: "Interview updated successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update interview. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (data: InsertInterview) => {
    if (editingInterview) {
      updateMutation.mutate({ id: editingInterview.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const openForm = (interview?: Interview) => {
    setEditingInterview(interview || null);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingInterview(null);
  };

  const handleDateSelect = (date: string) => {
    const newInterview: Partial<InsertInterview> = {
      date,
      candidateName: "",
      jobTitle: "",
      time: "09:00",
      type: "Phone Screen",
      notes: "",
    };
    setEditingInterview(newInterview as Interview);
    setIsFormOpen(true);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-48 mb-6"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-96 bg-muted rounded-xl"></div>
            <div className="h-96 bg-muted rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-foreground">Interviews</h2>
        <Button onClick={() => openForm()}>
          <Calendar className="w-4 h-4 mr-2" />
          Schedule Interview
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calendar */}
        <InterviewCalendar interviews={interviews} onDateSelect={handleDateSelect} />

        {/* Upcoming Interviews */}
        <Card className="material-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>Upcoming Interviews</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {interviews.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No interviews scheduled</h3>
                <p className="text-muted-foreground mb-4">
                  Schedule your first interview to get started
                </p>
                <Button onClick={() => openForm()}>
                  <Plus className="w-4 h-4 mr-2" />
                  Schedule Interview
                </Button>
              </div>
            ) : (
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {interviews.map((interview) => (
                  <div key={interview.id} className="flex items-center justify-between p-4 bg-accent/30 rounded-lg border border-border">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">{interview.candidateName}</h4>
                        <p className="text-sm text-muted-foreground">{interview.type} - {interview.jobTitle}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(interview.date).toLocaleDateString()} at {interview.time}
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" onClick={() => openForm(interview)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Video className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <InterviewForm
        isOpen={isFormOpen}
        onClose={closeForm}
        onSubmit={handleSubmit}
        interview={editingInterview}
      />
    </div>
  );
}
