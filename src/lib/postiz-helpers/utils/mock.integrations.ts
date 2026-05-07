/**
 * Mock integration storage using localStorage.
 * Used when the real backend is not available.
 * Replace with real API calls once the backend is ready.
 */

const STORAGE_KEY = 'mock_integrations';

export interface MockIntegration {
  id: string;
  name: string;
  identifier: string;
  type: string;
  picture: string;
  disabled: boolean;
  inBetweenSteps: boolean;
  refreshNeeded: boolean;
  changeProfilePicture: boolean;
  changeNickName: boolean;
  editor: 'none' | 'normal' | 'markdown' | 'html';
  display: string;
  additionalSettings: string;
  time: { time: number }[];
  customer: { id: string; name: string };
}

/** Default channels pre-seeded for demo purposes */
const DEFAULT_INTEGRATIONS: MockIntegration[] = [
  {
    id: 'mock-linkedin-1',
    name: 'Hamilton Dan',
    identifier: 'linkedin',
    type: 'social',
    picture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hamilton',
    disabled: false,
    inBetweenSteps: false,
    refreshNeeded: false,
    changeProfilePicture: false,
    changeNickName: false,
    editor: 'normal',
    display: 'normal',
    additionalSettings: '',
    time: [{ time: 540 }, { time: 600 }],
    customer: { id: '', name: '' },
  },
  {
    id: 'mock-tiktok-1',
    name: 'Daniel Hamilton',
    identifier: 'tiktok',
    type: 'social',
    picture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Daniel',
    disabled: false,
    inBetweenSteps: false,
    refreshNeeded: false,
    changeProfilePicture: false,
    changeNickName: false,
    editor: 'normal',
    display: 'normal',
    additionalSettings: '',
    time: [{ time: 600 }, { time: 660 }],
    customer: { id: '', name: '' },
  },
  {
    id: 'mock-youtube-1',
    name: 'HamiltonDan',
    identifier: 'youtube',
    type: 'social',
    picture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dan',
    disabled: false,
    inBetweenSteps: false,
    refreshNeeded: false,
    changeProfilePicture: false,
    changeNickName: false,
    editor: 'normal',
    display: 'normal',
    additionalSettings: '',
    time: [{ time: 660 }],
    customer: { id: '', name: '' },
  },
  {
    id: 'mock-pinterest-1',
    name: 'Daniel Hamilton',
    identifier: 'pinterest',
    type: 'social',
    picture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=PinterestUser',
    disabled: false,
    inBetweenSteps: false,
    refreshNeeded: false,
    changeProfilePicture: false,
    changeNickName: false,
    editor: 'normal',
    display: 'normal',
    additionalSettings: '',
    time: [{ time: 600 }],
    customer: { id: 'personal', name: 'Personal' },
  },
  {
    id: 'mock-instagram-1',
    name: 'Hamilton Dan',
    identifier: 'instagram',
    type: 'social',
    picture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=InstaUser',
    disabled: false,
    inBetweenSteps: false,
    refreshNeeded: false,
    changeProfilePicture: false,
    changeNickName: false,
    editor: 'normal',
    display: 'normal',
    additionalSettings: '',
    time: [{ time: 660 }],
    customer: { id: 'personal', name: 'Personal' },
  },
];

export const getMockIntegrations = (): MockIntegration[] => {
  if (typeof window === 'undefined') return DEFAULT_INTEGRATIONS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Seed defaults on first visit
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_INTEGRATIONS));
      return DEFAULT_INTEGRATIONS;
    }
    const saved: MockIntegration[] = JSON.parse(raw);
    // Merge saved channels with defaults (avoid duplicates by identifier+name)
    const combined = [...DEFAULT_INTEGRATIONS];
    for (const s of saved) {
      if (!combined.find((d) => d.id === s.id)) {
        combined.push(s);
      }
    }
    return combined;
  } catch {
    return DEFAULT_INTEGRATIONS;
  }
};

export const addMockIntegration = (identifier: string, name: string): MockIntegration => {
  const existing = getMockIntegrations();
  const dup = existing.find((i) => i.identifier === identifier && !DEFAULT_INTEGRATIONS.find(d => d.id === i.id));
  if (dup) return dup;

  const newIntegration: MockIntegration = {
    id: `mock-${identifier}-${Date.now()}`,
    name,
    identifier,
    type: 'social',
    picture: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name.replace(/\s+/g, '')}`,
    disabled: false,
    inBetweenSteps: false,
    refreshNeeded: false,
    changeProfilePicture: false,
    changeNickName: false,
    editor: 'normal',
    display: 'normal',
    additionalSettings: '',
    time: [{ time: 600 }],
    customer: { id: '', name: '' },
  };

  // Only save user-added channels (not defaults) to localStorage
  const userAdded = existing.filter((i) => !DEFAULT_INTEGRATIONS.find(d => d.id === i.id));
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...userAdded, newIntegration]));
  return newIntegration;
};

export const removeMockIntegration = (id: string): void => {
  const existing = getMockIntegrations();
  const userAdded = existing.filter((i) => !DEFAULT_INTEGRATIONS.find(d => d.id === i.id) && i.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(userAdded));
};
