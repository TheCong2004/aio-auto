import { request } from '@/utils/request';
import { useCallback } from 'react';
import { getMockIntegrations } from '@/lib/postiz-helpers/utils/mock.integrations';

export interface FetchOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  data?: any;
  body?: any;
  params?: Record<string, any>;
}

export interface FetchResponse<T = any> {
  data: T | null;
  error: Error | null;
  loading: boolean;
}

const getMockData = (url: string, config?: any) => {
  if (url.includes('/signatures/default')) {
    return { id: 'default', name: 'Default Signature', content: 'Best regards' };
  }
  if (url.includes('/sets')) {
    return [];
  }
  if (url.includes('/posts/list')) {
    return { posts: [], total: 0 };
  }
  if (url.includes('/posts/find-slot')) {
    const date = new Date();
    date.setHours(date.getHours() + 2, 0, 0, 0);
    return { date: date.toISOString() };
  }
  if (url.includes('/posts/group/')) {
    return {
      posts: [
        {
          id: 'mock-post-edit',
          content: 'Sample content',
          image: '',
          publishDate: new Date().toISOString(),
          settings: {},
        }
      ]
    };
  }
  if (url.includes('/posts') && config?.method === 'GET') {
    // Generate posts relative to current week so they always show on calendar
    const now = new Date();
    const weekStart = new Date(now);
    const dayOfWeek = weekStart.getDay();
    const daysToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    weekStart.setDate(weekStart.getDate() + daysToMonday);
    weekStart.setHours(0, 0, 0, 0);

    const d = (dayOffset: number, hour: number, min = 0) => {
      const dt = new Date(weekStart);
      dt.setDate(dt.getDate() + dayOffset);
      dt.setHours(hour, min, 0, 0);
      return dt.toISOString();
    };

    const posts = [
      {
        id: 'post-1', group: 'g1', state: 'QUEUE',
        content: 'Small daily workouts beat occasional marathon sessions — consistency is key!',
        image: '', publishDate: d(1, 10, 0), actualDate: d(1, 10, 0),
        integration: { id: 'mock-tiktok-1', name: 'Daniel Hamilton', picture: '/icons/platforms/tiktok.png', providerIdentifier: 'tiktok' },
        tags: [], topicName: 'News',
      },
      {
        id: 'post-2', group: 'g2', state: 'QUEUE',
        content: 'Top 3 stretches to do every morning for better flexibility and energy.',
        image: '', publishDate: d(3, 9, 0), actualDate: d(3, 9, 0),
        integration: { id: 'mock-linkedin-1', name: 'Hamilton Dan', picture: '/icons/platforms/linkedin.png', providerIdentifier: 'linkedin' },
        tags: [], topicName: null,
      },
      {
        id: 'post-3', group: 'g3', state: 'QUEUE',
        content: 'Draft: New Track — drop soon 🎵',
        image: '', publishDate: d(2, 11, 0), actualDate: d(2, 11, 0),
        integration: { id: 'mock-instagram-1', name: 'Hamilton Dan', picture: '/icons/platforms/instagram.png', providerIdentifier: 'instagram' },
        tags: [], topicName: 'Personal',
      },
      {
        id: 'post-4', group: 'g4', state: 'PUBLISHED',
        content: 'Burn calories at home with these 10-minute no-equipment routines!',
        image: '', publishDate: d(2, 12, 0), actualDate: d(2, 12, 0),
        integration: { id: 'mock-pinterest-1', name: 'Daniel Hamilton', picture: '/icons/platforms/pinterest.png', providerIdentifier: 'pinterest' },
        tags: [], topicName: 'Personal',
      },
      {
        id: 'post-5', group: 'g5', state: 'QUEUE',
        content: 'Track your progress weekly — small wins add up to big results 💪',
        image: '', publishDate: d(4, 10, 0), actualDate: d(4, 10, 0),
        integration: { id: 'mock-youtube-1', name: 'HamiltonDan', picture: '/icons/platforms/youtube.png', providerIdentifier: 'youtube' },
        tags: [], topicName: 'Personal',
      },
      {
        id: 'post-6', group: 'g6', state: 'QUEUE',
        content: '5-minute meditation to start your day with focus and calm 🧘',
        image: [], publishDate: d(1, 11, 0), actualDate: d(1, 11, 0),
        integration: { id: 'mock-instagram-1', name: 'Hamilton Dan', picture: '/icons/platforms/instagram.png', providerIdentifier: 'instagram' },
        tags: [], topicName: 'News',
      },
    ];

    return { posts, total: posts.length, integrations: [], comments: [] };
  }
  if (url.includes('/integrations/social')) {
    // No real backend — return a fake success URL that the mock handler
    // in add.provider.component will intercept and save to localStorage.
    return { err: null, url: '__mock__' };
  }
  if (url.includes('/integrations/list')) {
    return { integrations: getMockIntegrations() };
  }
  if (url.match(/\/integrations(\?|$)/)) {
    return {
      social: [
        { identifier: 'facebook', name: 'Facebook', isExternal: false, isWeb3: false },
        { identifier: 'instagram', name: 'Instagram', isExternal: false, isWeb3: false },
        { identifier: 'twitter', name: 'X (Twitter)', isExternal: false, isWeb3: false },
        { identifier: 'linkedin', name: 'LinkedIn', isExternal: false, isWeb3: false },
        { identifier: 'youtube', name: 'YouTube', isExternal: false, isWeb3: false },
        { identifier: 'tiktok', name: 'TikTok', isExternal: false, isWeb3: false },
        { identifier: 'pinterest', name: 'Pinterest', isExternal: false, isWeb3: false },
        { identifier: 'reddit', name: 'Reddit', isExternal: false, isWeb3: false },
        { identifier: 'threads', name: 'Threads', isExternal: false, isWeb3: false },
        { identifier: 'discord', name: 'Discord', isExternal: false, isWeb3: false },
      ],
      article: [
        { identifier: 'devto', name: 'Dev.to' },
        { identifier: 'medium', name: 'Medium' },
        { identifier: 'hashnode', name: 'Hashnode' },
      ],
    };
  }
  if (url.includes('/sets')) {
    return [];
  }
  if (url.includes('/signatures/default')) {
    return { id: 'default', name: 'Default Signature', content: 'Best regards' };
  }
  if (url.includes('/settings/shortlink')) {
    return { shortlink: 'ASK' };
  }
  if (url.includes('/posts/should-shortlink')) {
    return { ask: false };
  }
  if (url.includes('/posts') && config?.method === 'POST') {
    return { success: true };
  }
  if (url.includes('/posts') && config?.method === 'PATCH') {
    return { success: true };
  }
  if (url.includes('/posts/find-slot')) {
    return { date: new Date().toISOString() };
  }
  if (url.includes('/posts') && config?.method === 'DELETE') {
    return { success: true };
  }
  if (url.includes('/me')) {
    return {
      id: '1',
      name: 'Mock User',
      email: 'mock@example.com',
      tier: { ai: true, current: 'pro' }
    };
  }
  if (url.includes('/analytics/trending')) {
    return {
      last: '0',
      predictions: '0'
    };
  }
  if (url.includes('/analytics')) {
    return [];
  }
  if (url.includes('/copilot')) {
    return { threads: [] };
  }
  return {};
};

/**
 * Custom fetch hook that wraps axios request with mock fallback
 */
export const useFetch = () => {
  return useCallback(async (url: string, options?: FetchOptions) => {
    console.log(`[Mock Fetch] Requesting: ${url}`, options);
    const config: any = {
      method: options?.method || 'GET',
      ...options,
    };

    if (options?.body && !options?.data) {
      config.data = options.body;
    }

    try {
      const response = await request(url, config);
      // In request.ts we changed it to return the full response
      (response as any).json = async () => response.data;
      return response as any;
    } catch (error) {
      console.warn(`Fetch failed for ${url}, returning mock data.`, error);
      const mockData = getMockData(url, config) || {};
      return {
        data: mockData,
        json: async () => mockData,
        status: 200,
        ok: true
      } as any;
    }
  }, []);
};

/**
 * Alternative fetch function that can be used directly with mock fallback
 */
export const fetch = async (url: string, options?: FetchOptions) => {
  const config: any = {
    method: options?.method || 'GET',
    ...options,
  };

  if (options?.body && !options?.data) {
    config.data = options.body;
  }

  try {
    const response = await request(url, config);
    (response as any).json = async () => response.data;
    return response as any;
  } catch (error) {
    console.warn(`Fetch failed for ${url}, returning mock data.`, error);
    const mockData = getMockData(url, config);
    return {
      data: mockData,
      json: async () => mockData,
      status: 200,
      ok: true
    } as any;
  }
};
/**
 * Mock FetchWrapperComponent that simply renders children
 */
export const FetchWrapperComponent: React.FC<{
  children: React.ReactNode;
  baseUrl?: string;
  afterRequest?: (url: string, options: any, response: any) => Promise<boolean> | void;
}> = ({ children }) => {
  return children;
};
