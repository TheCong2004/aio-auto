/**
 * Pricing configuration for subscriptions
 */
export interface PricingTier {
  id: string;
  name: string;
  price: number;
  monthlyPrice: number;
  yearlyPrice: number;
  currency: string;
  features: string[];
  limits: {
    posts?: number;
    channels?: number;
    storage?: number;
    apiCalls?: number;
  };
  popular?: boolean;
}

export const pricing: PricingTier[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    monthlyPrice: 0,
    yearlyPrice: 0,
    currency: 'USD',
    features: ['1 calendar', '3 team members', 'Basic analytics'],
    limits: {
      posts: 10,
      channels: 3,
      storage: 1000, // MB
      apiCalls: 100,
    },
  },
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    monthlyPrice: 29,
    yearlyPrice: 290,
    currency: 'USD',
    features: [
      'Unlimited calendars',
      '10 team members',
      'Advanced analytics',
      'Custom branding',
    ],
    limits: {
      posts: 100,
      channels: 10,
      storage: 10000,
      apiCalls: 1000,
    },
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 99,
    monthlyPrice: 99,
    yearlyPrice: 990,
    currency: 'USD',
    popular: true,
    features: [
      'Everything in Starter',
      'Unlimited team members',
      'AI-powered content generation',
      'Priority support',
      'White-label solutions',
    ],
    limits: {
      posts: 1000,
      channels: 50,
      storage: 100000,
      apiCalls: 10000,
    },
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 299,
    monthlyPrice: 299,
    yearlyPrice: 2990,
    currency: 'USD',
    features: [
      'Everything in Pro',
      'Dedicated account manager',
      'Custom integrations',
      'SLA guarantee',
      'Advanced security',
    ],
    limits: {
      posts: -1, // Unlimited
      channels: -1,
      storage: -1,
      apiCalls: -1,
    },
  },
];

export const getPricingTier = (tierId: string): PricingTier | undefined => {
  return pricing.find((tier) => tier.id === tierId);
};
