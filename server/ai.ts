import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const DEFAULT_OPENAI_MODEL = "gpt-4o";
const DEFAULT_OLLAMA_MODEL = "llama2";

export interface AIAnalysisResult {
  skills: string[];
  experience: string;
  summary: string;
}

export class AIService {
  private openaiClient: OpenAI | null = null;
  private ollamaBaseUrl: string = "http://localhost:11434";

  constructor() {
    // Initialize OpenAI client if API key is available
    const openaiKey = process.env.OPENAI_API_KEY;
    if (openaiKey) {
      this.openaiClient = new OpenAI({ apiKey: openaiKey });
    }
  }

  async analyzeResumeWithOpenAI(resumeText: string, apiKey?: string): Promise<AIAnalysisResult> {
    let client = this.openaiClient;
    
    // Use provided API key if available
    if (apiKey && !this.openaiClient) {
      client = new OpenAI({ apiKey });
    }
    
    if (!client) {
      throw new Error("OpenAI API key not configured");
    }

    try {
      const response = await client.chat.completions.create({
        model: DEFAULT_OPENAI_MODEL,
        messages: [
          {
            role: "system",
            content: "You are a recruitment expert analyzing resumes. Extract key information and respond in JSON format with: skills (array of strings), experience (string describing years/level), and summary (brief professional summary)."
          },
          {
            role: "user",
            content: `Please analyze this resume and extract the key information:\n\n${resumeText}`
          }
        ],
        response_format: { type: "json_object" },
        max_tokens: 500
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      
      return {
        skills: Array.isArray(result.skills) ? result.skills : [],
        experience: result.experience || "Not specified",
        summary: result.summary || "No summary available"
      };
    } catch (error) {
      console.error("OpenAI analysis error:", error);
      throw new Error("Failed to analyze resume with OpenAI");
    }
  }

  async analyzeResumeWithOllama(resumeText: string, model: string = DEFAULT_OLLAMA_MODEL): Promise<AIAnalysisResult> {
    try {
      const prompt = `Analyze this resume and extract key information. Respond in JSON format with skills (array), experience (string), and summary (string):\n\n${resumeText}`;
      
      const response = await fetch(`${this.ollamaBaseUrl}/api/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: model,
          prompt: prompt,
          stream: false,
          format: "json"
        })
      });

      if (!response.ok) {
        throw new Error(`Ollama API error: ${response.status}`);
      }

      const data = await response.json();
      let result;
      
      try {
        result = JSON.parse(data.response);
      } catch {
        // If JSON parsing fails, try to extract information manually
        result = this.extractInfoFromText(data.response);
      }

      return {
        skills: Array.isArray(result.skills) ? result.skills : [],
        experience: result.experience || "Not specified",
        summary: result.summary || "No summary available"
      };
    } catch (error) {
      console.error("Ollama analysis error:", error);
      throw new Error("Failed to analyze resume with Ollama");
    }
  }

  async analyzeResumeWithGemini(resumeText: string, apiKey?: string): Promise<AIAnalysisResult> {
    // Mock Gemini implementation - in production this would use the actual Gemini API
    try {
      // Simulate AI analysis delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Extract some basic information from the resume text
      const skills = this.extractSkillsFromText(resumeText);
      const experience = this.extractExperienceFromText(resumeText);
      const summary = this.generateSummary(resumeText);

      return { skills, experience, summary };
    } catch (error) {
      console.error("Gemini analysis error:", error);
      throw new Error("Failed to analyze resume with Gemini");
    }
  }

  async analyzeResume(
    resumeText: string, 
    provider: "openai" | "ollama" | "gemini" = "gemini",
    apiKey?: string,
    model?: string
  ): Promise<AIAnalysisResult> {
    switch (provider) {
      case "openai":
        return this.analyzeResumeWithOpenAI(resumeText, apiKey);
      case "ollama":
        return this.analyzeResumeWithOllama(resumeText, model);
      case "gemini":
        return this.analyzeResumeWithGemini(resumeText, apiKey);
      default:
        throw new Error(`Unsupported AI provider: ${provider}`);
    }
  }

  // Helper methods for basic text extraction
  private extractSkillsFromText(text: string): string[] {
    const commonSkills = [
      'JavaScript', 'Python', 'Java', 'React', 'Node.js', 'TypeScript', 
      'HTML', 'CSS', 'SQL', 'Git', 'Docker', 'AWS', 'Linux', 'Angular',
      'Vue.js', 'MongoDB', 'PostgreSQL', 'Redis', 'Kubernetes', 'GraphQL',
      'REST API', 'Microservices', 'Agile', 'Scrum', 'Project Management'
    ];
    
    const textUpper = text.toUpperCase();
    return commonSkills.filter(skill => 
      textUpper.includes(skill.toUpperCase())
    ).slice(0, 8);
  }

  private extractExperienceFromText(text: string): string {
    const yearMatches = text.match(/(\d+)[\s-]*(year|yr)/gi);
    if (yearMatches && yearMatches.length > 0) {
      const years = yearMatches[0].match(/\d+/);
      if (years) {
        const yearCount = parseInt(years[0]);
        if (yearCount <= 2) return "0-2 years";
        if (yearCount <= 5) return "3-5 years";
        if (yearCount <= 10) return "5-10 years";
        return "10+ years";
      }
    }
    
    if (text.toLowerCase().includes('senior')) return "5+ years";
    if (text.toLowerCase().includes('lead') || text.toLowerCase().includes('principal')) return "7+ years";
    if (text.toLowerCase().includes('junior') || text.toLowerCase().includes('intern')) return "0-2 years";
    
    return "3-5 years";
  }

  private generateSummary(text: string): string {
    const firstSentences = text.split(/[.!?]+/).slice(0, 2).join('. ').trim();
    if (firstSentences.length > 100) {
      return firstSentences.substring(0, 200) + "...";
    }
    return firstSentences || "Professional with diverse experience in technology.";
  }

  private extractInfoFromText(text: string): any {
    return {
      skills: this.extractSkillsFromText(text),
      experience: this.extractExperienceFromText(text),
      summary: this.generateSummary(text)
    };
  }

  // Check if Ollama is available
  async checkOllamaAvailability(): Promise<boolean> {
    try {
      const response = await fetch(`${this.ollamaBaseUrl}/api/tags`, {
        method: 'GET',
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  // Get available Ollama models
  async getOllamaModels(): Promise<string[]> {
    try {
      const response = await fetch(`${this.ollamaBaseUrl}/api/tags`);
      if (!response.ok) return [];
      
      const data = await response.json();
      return data.models?.map((model: any) => model.name) || [];
    } catch {
      return [];
    }
  }
}

export const aiService = new AIService();