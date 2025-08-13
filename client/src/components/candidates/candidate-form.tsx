import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { insertCandidateSchema, type InsertCandidate, type Candidate } from "@shared/schema";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { Loader2, Sparkles, Brain, Cpu, Zap, AlertCircle } from "lucide-react";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

interface CandidateFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: InsertCandidate) => void;
  candidate?: Candidate | null;
}

const statusOptions = [
  { value: 'New', label: 'New' },
  { value: 'Screening', label: 'Screening' },
  { value: 'Interviewing', label: 'Interviewing' },
  { value: 'Hired', label: 'Hired' },
  { value: 'Rejected', label: 'Rejected' },
];

export default function CandidateForm({ isOpen, onClose, onSubmit, candidate }: CandidateFormProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiProvider, setAiProvider] = useState<"openai" | "ollama" | "gemini">("gemini");
  const [selectedModel, setSelectedModel] = useState<string>("");
  const { toast } = useToast();

  // Query AI status and available models
  const { data: aiStatus } = useQuery({
    queryKey: ['/api/ai/status'],
    enabled: isOpen
  });

  const { data: ollamaModels } = useQuery({
    queryKey: ['/api/ai/ollama/models'],
    enabled: isOpen && aiProvider === "ollama"
  });

  const form = useForm<InsertCandidate>({
    resolver: zodResolver(insertCandidateSchema),
    defaultValues: candidate ? {
      name: candidate.name,
      email: candidate.email,
      phone: candidate.phone ?? "",
      job: candidate.job,
      status: candidate.status,
      photo: candidate.photo ?? "",
      resume: candidate.resume ?? "",
      linkedin: candidate.linkedin ?? "",
      github: candidate.github ?? "",
      skills: candidate.skills ?? [],
      experience: candidate.experience ?? "",
      summary: candidate.summary ?? "",
    } : {
      name: "",
      email: "",
      phone: "",
      job: "",
      status: "New",
      photo: "",
      resume: "",
      linkedin: "",
      github: "",
      skills: [],
      experience: "",
      summary: "",
    },
  });

  const handleSubmit = (data: InsertCandidate) => {
    onSubmit(data);
    form.reset();
    onClose();
  };

  const handleAnalyzeResume = async () => {
    const resumeText = form.getValues("resume");
    if (!resumeText) {
      toast({
        title: "Resume Required",
        description: "Please enter resume text first",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    try {
      const analysis = await api.ai.analyzeResume(resumeText, aiProvider, selectedModel || undefined);
      
      // Update form with AI analysis
      form.setValue("skills", analysis.skills);
      form.setValue("experience", analysis.experience);
      form.setValue("summary", analysis.summary);
      
      toast({
        title: "Resume Analyzed",
        description: `Successfully analyzed resume using ${aiProvider.toUpperCase()}`,
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : 'Failed to analyze resume',
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {candidate ? 'Edit Candidate' : 'Add New Candidate'}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter full name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input {...field} type="email" placeholder="Enter email address" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter phone number" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="job"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Job Position</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter job position" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Status</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {statusOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="linkedin"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>LinkedIn URL</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="https://linkedin.com/in/..." />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="github"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>GitHub URL</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="https://github.com/..." />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="resume"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Resume/CV Text</FormLabel>
                  <FormControl>
                    <Textarea 
                      {...field} 
                      placeholder="Paste resume text here..." 
                      rows={4}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* AI Provider Selection */}
            <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border">
              <Label className="text-sm font-medium">AI Analysis Options</Label>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <Button
                  type="button"
                  variant={aiProvider === "gemini" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setAiProvider("gemini")}
                  className="flex items-center justify-center"
                >
                  <Sparkles className="w-4 h-4 mr-1" />
                  Gemini
                  {aiStatus?.gemini && <Badge variant="secondary" className="ml-1 text-xs">Ready</Badge>}
                </Button>
                
                <Button
                  type="button"
                  variant={aiProvider === "openai" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setAiProvider("openai")}
                  className="flex items-center justify-center"
                  disabled={!aiStatus?.openai}
                >
                  <Brain className="w-4 h-4 mr-1" />
                  OpenAI
                  {aiStatus?.openai ? (
                    <Badge variant="secondary" className="ml-1 text-xs">Ready</Badge>
                  ) : (
                    <AlertCircle className="w-3 h-3 ml-1 text-red-500" />
                  )}
                </Button>
                
                <Button
                  type="button"
                  variant={aiProvider === "ollama" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setAiProvider("ollama")}
                  className="flex items-center justify-center"
                  disabled={!aiStatus?.ollama}
                >
                  <Cpu className="w-4 h-4 mr-1" />
                  Ollama
                  {aiStatus?.ollama ? (
                    <Badge variant="secondary" className="ml-1 text-xs">Ready</Badge>
                  ) : (
                    <AlertCircle className="w-3 h-3 ml-1 text-red-500" />
                  )}
                </Button>
              </div>

              {aiProvider === "ollama" && aiStatus?.ollama && (
                <Select value={selectedModel} onValueChange={setSelectedModel}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Ollama model..." />
                  </SelectTrigger>
                  <SelectContent>
                    {ollamaModels?.models?.map((model) => (
                      <SelectItem key={model} value={model}>
                        {model}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}

              <Button
                type="button"
                variant="outline"
                onClick={handleAnalyzeResume}
                disabled={isAnalyzing || !form.getValues("resume") || (aiProvider === "ollama" && !selectedModel && aiStatus?.ollama)}
                className="w-full"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing with {aiProvider.toUpperCase()}...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Analyze with {aiProvider.toUpperCase()}
                  </>
                )}
              </Button>
            </div>

            <FormField
              control={form.control}
              name="experience"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Experience</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="e.g., 3-5 years" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="summary"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Summary</FormLabel>
                  <FormControl>
                    <Textarea 
                      {...field} 
                      placeholder="Brief summary of the candidate..." 
                      rows={3}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="gap-2">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit">
                {candidate ? 'Update' : 'Add'} Candidate
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
