import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useTheme } from "@/hooks/use-theme";
import { api } from "@/lib/api";
import { Settings, Save, Key, Brain, Cpu, Sparkles, CheckCircle, AlertCircle, ExternalLink } from "lucide-react";

export default function SettingsView() {
  const { toast } = useToast();
  const { theme, toggleTheme } = useTheme();
  const queryClient = useQueryClient();

  const { data: settings, isLoading } = useQuery({
    queryKey: ["/api/settings"],
    queryFn: () => api.settings.get(),
  });

  // Query AI status to show connection status
  const { data: aiStatus } = useQuery({
    queryKey: ['/api/ai/status'],
    staleTime: 30000, // Refresh every 30 seconds
  });

  const { data: ollamaModels } = useQuery({
    queryKey: ['/api/ai/ollama/models'],
    enabled: !!(aiStatus as any)?.ollama,
  });

  const [formData, setFormData] = useState({
    aiProvider: "gemini",
    apiKey: "",
    openaiApiKey: "",
    ollamaUrl: "http://localhost:11434",
    notifications: true,
    autoSchedule: false,
    language: "en",
  });

  // Update form data when settings are loaded
  useEffect(() => {
    if (settings) {
      setFormData({
        aiProvider: settings.aiProvider || "gemini",
        apiKey: settings.apiKey || "",
        openaiApiKey: settings.openaiApiKey || "",
        ollamaUrl: settings.ollamaUrl || "http://localhost:11434",
        notifications: settings.notifications ?? true,
        autoSchedule: settings.autoSchedule ?? false,
        language: settings.language || "en",
      });
    }
  }, [settings]);

  const updateMutation = useMutation({
    mutationFn: api.settings.update,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
      toast({
        title: "Success",
        description: "Settings updated successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update settings. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSave = () => {
    updateMutation.mutate(formData);
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-48 mb-6"></div>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-20 bg-muted rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-foreground">Settings</h2>
        <Button onClick={handleSave} disabled={updateMutation.isPending}>
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* LLM API Configuration */}
        <Card className="material-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Key className="w-5 h-5" />
              <span>LLM API Configuration</span>
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-2">
              Configure your API keys for different AI providers to enable resume analysis and other AI features.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Default Provider Selection */}
            <div className="space-y-2">
              <Label htmlFor="aiProvider">Default AI Provider</Label>
              <Select
                value={formData.aiProvider}
                onValueChange={(value) => handleInputChange('aiProvider', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select AI provider" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gemini">Google Gemini</SelectItem>
                  <SelectItem value="openai">OpenAI</SelectItem>
                  <SelectItem value="ollama">Ollama (Local)</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                This will be the default provider when analyzing resumes
              </p>
            </div>

            {/* Google Gemini */}
            <div className="space-y-3 p-4 border rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-blue-500" />
                  <Label className="text-base font-medium">Google Gemini</Label>
                  {(aiStatus as any)?.gemini ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-500" />
                  )}
                </div>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer">
                    Get API Key <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </Button>
              </div>
              
              <Input
                id="apiKey"
                type="password"
                value={formData.apiKey}
                onChange={(e) => handleInputChange('apiKey', e.target.value)}
                placeholder="Enter your Google Gemini API key"
              />
              <p className="text-xs text-muted-foreground">
                Free tier available with usage limits. Always available as fallback option.
              </p>
            </div>

            {/* OpenAI */}
            <div className="space-y-3 p-4 border rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Brain className="w-5 h-5 text-green-500" />
                  <Label className="text-base font-medium">OpenAI</Label>
                  {(aiStatus as any)?.openai ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-500" />
                  )}
                </div>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer">
                    Get API Key <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </Button>
              </div>
              
              <Input
                id="openaiApiKey"
                type="password"
                value={formData.openaiApiKey}
                onChange={(e) => handleInputChange('openaiApiKey', e.target.value)}
                placeholder="Enter your OpenAI API key (sk-...)"
              />
              <p className="text-xs text-muted-foreground">
                Uses GPT-4o model for high-quality analysis. Pay-per-use pricing.
              </p>
            </div>

            {/* Ollama */}
            <div className="space-y-3 p-4 border rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Cpu className="w-5 h-5 text-purple-500" />
                  <Label className="text-base font-medium">Ollama (Local)</Label>
                  {(aiStatus as any)?.ollama ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-500" />
                  )}
                </div>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://ollama.ai/" target="_blank" rel="noopener noreferrer">
                    Download Ollama <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </Button>
              </div>
              
              <Input
                id="ollamaUrl"
                type="url"
                value={formData.ollamaUrl}
                onChange={(e) => handleInputChange('ollamaUrl', e.target.value)}
                placeholder="http://localhost:11434"
              />
              
              {(aiStatus as any)?.ollama && (ollamaModels as any)?.models && (
                <div className="space-y-2">
                  <Label className="text-sm">Available Models ({(ollamaModels as any).models.length})</Label>
                  <div className="flex flex-wrap gap-1">
                    {(ollamaModels as any).models.slice(0, 5).map((model: string) => (
                      <span key={model} className="text-xs bg-purple-100 dark:bg-purple-900 px-2 py-1 rounded">
                        {model}
                      </span>
                    ))}
                    {(ollamaModels as any).models.length > 5 && (
                      <span className="text-xs text-muted-foreground">
                        +{(ollamaModels as any).models.length - 5} more
                      </span>
                    )}
                  </div>
                </div>
              )}
              
              <p className="text-xs text-muted-foreground">
                Run AI models locally on your machine. Free and private, but requires local setup.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Application Settings */}
        <Card className="material-card">
          <CardHeader>
            <CardTitle>Application Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <Label>Dark Mode</Label>
                <p className="text-sm text-muted-foreground">Switch between light and dark themes</p>
              </div>
              <Switch
                checked={theme === 'dark'}
                onCheckedChange={toggleTheme}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Email Notifications</Label>
                <p className="text-sm text-muted-foreground">Receive notifications about interviews and updates</p>
              </div>
              <Switch
                checked={formData.notifications}
                onCheckedChange={(value) => handleInputChange('notifications', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Auto-Schedule Interviews</Label>
                <p className="text-sm text-muted-foreground">Automatically suggest interview time slots</p>
              </div>
              <Switch
                checked={formData.autoSchedule}
                onCheckedChange={(value) => handleInputChange('autoSchedule', value)}
              />
            </div>

            <div>
              <Label htmlFor="language">Language</Label>
              <Select
                value={formData.language}
                onValueChange={(value) => handleInputChange('language', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="es">Spanish</SelectItem>
                  <SelectItem value="fr">French</SelectItem>
                  <SelectItem value="de">German</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Data & Privacy */}
        <Card className="material-card">
          <CardHeader>
            <CardTitle>Data & Privacy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full justify-start">
              Export Data
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Import Data
            </Button>
            <Button variant="destructive" className="w-full justify-start">
              Clear All Data
            </Button>
          </CardContent>
        </Card>

        {/* System Information */}
        <Card className="material-card">
          <CardHeader>
            <CardTitle>System Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Version</span>
              <span className="font-medium">1.0.0</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Environment</span>
              <span className="font-medium">Development</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Database</span>
              <span className="font-medium">In-Memory Storage</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}