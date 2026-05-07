/**
 * Generator DTOs for AI-powered content generation
 */

export interface GeneratorDto {
  id?: string;
  title: string;
  description?: string;
  prompt: string;
  style?: 'professional' | 'casual' | 'humorous' | 'formal';
  tone?: 'positive' | 'neutral' | 'negative';
  length?: 'short' | 'medium' | 'long';
  language?: string;
  platforms?: string[];
  includeHashtags?: boolean;
  includeEmojis?: boolean;
  temperature?: number; // 0-2, controls randomness
  maxTokens?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface GenerateContentDto {
  prompt: string;
  style?: string;
  tone?: string;
  length?: string;
  language?: string;
  platforms?: string[];
  includeHashtags?: boolean;
  includeEmojis?: boolean;
}

export interface GeneratedContentDto {
  content: string;
  variants?: string[];
  hashtags?: string[];
  suggestions?: string[];
}

export interface SaveGeneratorDto {
  name: string;
  description?: string;
  prompt: string;
  settings?: Record<string, any>;
}
