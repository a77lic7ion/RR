import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Users, Calendar, Eye, Edit } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import type { Job } from "@shared/schema";

const getStatusColor = (status: string) => {
  const colors = {
    'Active': 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
    'Draft': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300',
    'Closed': 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
  };
  return colors[status as keyof typeof colors] || colors['Draft'];
};

export default function JobsView() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: jobs = [], isLoading } = useQuery({
    queryKey: ["/api/jobs"],
    queryFn: () => api.jobs.getAll(),
  });

  const handleAddJob = () => {
    toast({
      title: "Coming Soon",
      description: "Job creation form will be available soon!",
    });
  };

  const handleEditJob = (job: Job) => {
    toast({
      title: "Edit Job",
      description: `Editing job: ${job.title}`,
    });
  };

  const handleViewJob = (job: Job) => {
    toast({
      title: "View Job",
      description: `Viewing details for: ${job.title}`,
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-48 mb-6"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-48 bg-muted rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-foreground">Jobs</h2>
        <Button onClick={handleAddJob}>
          <Plus className="w-4 h-4 mr-2" />
          Post New Job
        </Button>
      </div>

      {jobs.length === 0 ? (
        <Card className="material-card">
          <CardContent className="p-12 text-center">
            <Plus className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No jobs posted yet</h3>
            <p className="text-muted-foreground mb-4">
              Create your first job posting to start attracting candidates
            </p>
            <Button onClick={handleAddJob}>
              <Plus className="w-4 h-4 mr-2" />
              Post New Job
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {jobs.map((job) => (
            <Card key={job.id} className="material-card hover:scale-105 transition-transform duration-200">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-foreground truncate">{job.title}</h3>
                      <p className="text-muted-foreground">{job.department}</p>
                    </div>
                    <Badge className={`status-badge ${getStatusColor(job.status)} ml-3`}>
                      {job.status}
                    </Badge>
                  </div>

                  {job.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">{job.description}</p>
                  )}

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{job.applicantCount || 0} applicants</span>
                      </div>
                      {job.postedAt && (
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span className="text-muted-foreground">
                            Posted {new Date(job.postedAt).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex space-x-2 pt-2">
                    <Button size="sm" variant="outline" className="flex-1" onClick={() => handleEditJob(job)}>
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" className="flex-1" onClick={() => handleViewJob(job)}>
                      <Eye className="w-4 h-4 mr-1" />
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
