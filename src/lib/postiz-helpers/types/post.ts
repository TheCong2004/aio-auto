/**
 * Post type definition for postiz
 */
export interface Post {
  id: string;
  group: string;
  content: string;
  settings?: Record<string, any>;
  image?: string;
  publishDate?: Date;
  actualDate?: Date;
  integrationPicture?: string;
  integration?: string;
  state?: PostState;
  error?: string;
  intervalInDays?: number;
  [key: string]: any;
}

export type PostState = 'PUBLISHED' | 'QUEUE' | 'ERROR' | 'DRAFT';

export type State = PostState | string;

export interface Tags {
  id: string;
  name: string;
  [key: string]: any;
}
