export interface CreditCard {
  id: string;
  name: string;
  issuer: string;
  annualFee: number;
  rewardStructure: RewardCategory[];
  signUpBonus?: SignUpBonus;
  benefits: string[];
  image?: string;
}

export interface RewardCategory {
  category: string;
  rate: number;
  limit?: number;
  isRotating?: boolean;
}

export interface SignUpBonus {
  amount: number;
  spending: number;
  timeframe: number; // months
}

export interface UserCard extends CreditCard {
  dateAdded: string;
  isActive: boolean;
}

export interface PurchaseRecommendation {
  card: UserCard;
  expectedReturn: number;
  reasoning: string;
  category: string;
}

export interface Merchant {
  name: string;
  category: string;
  confidence: number;
}

export const CARD_CATEGORIES = [
  'Groceries',
  'Gas',
  'Dining',
  'Travel',
  'Online Shopping',
  'Department Stores',
  'Entertainment',
  'Streaming Services',
  'Phone/Internet',
  'Everything Else'
] as const;

export type CardCategory = typeof CARD_CATEGORIES[number];