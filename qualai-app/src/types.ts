export interface AITool {
  id: string;
  name: string;
  category: "text" | "code" | "image" | "video" | "audio" | "productivity";
  description: string;
  whyChoose: string;
  priceModel: "Free" | "Freemium" | "Paid";
  priceDetails: string;
  strength: string;
  weakness: string;
  link: string;
  isPopular?: boolean;
  score?: number; // Calculated dynamic match score
  keyFeatures: string[];
}

export interface DiagnosticInput {
  taskType: string;
  budget: "free" | "freemium" | "any";
  experience: "beginner" | "intermediate" | "advanced";
  features: string[];
}

export interface RecommendationResponse {
  tools: {
    id: string;
    name: string;
    score: number;
    description: string;
    whyChoose: string;
    priceModel: string;
    strength: string;
    weakness: string;
    link: string;
    keyFeatures: string[];
  }[];
  customExplanation: string;
  geminiEnhanced: boolean;
  matchEspecifico?: boolean;
}

