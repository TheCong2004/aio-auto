/**
 * Integration DTOs
 */

export interface ApiKeyDto {
  id?: string;
  name: string;
  apiKey: string;
  platform: string;
  active?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IntegrationDto {
  id?: string;
  type: string;
  identifier: string;
  data?: Record<string, any>;
  active?: boolean;
}

export interface ConnectIntegrationDto {
  provider: string;
  credentials: Record<string, any>;
}

export interface DisconnectIntegrationDto {
  integrationId: string;
}
