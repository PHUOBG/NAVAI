
export type Category = 'Study' | 'Design' | 'Code' | 'Content';

export interface AIModel {
  id: string;
  name: string;
  logo: string;
  description: string;
  matchScore: number;
  priceType: 'Free' | 'Paid' | 'Freemium';
  monthlyPrice?: number;
  category: Category[];
  pros: string[];
  cons: string[];
  tags: string[];
}

export interface UserSubscription {
  aiId: string;
  plan: 'Free' | 'Pro' | 'Enterprise';
  renewalDate: string;
  status: 'Healthy' | 'Expiring' | 'Expired';
  price: number;
  remindersEnabled: boolean;
}
