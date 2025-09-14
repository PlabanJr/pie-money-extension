import { CreditCard } from '@/types/card';

export const CARD_DATABASE: CreditCard[] = [
  {
    id: 'chase-sapphire-preferred',
    name: 'Sapphire Preferred',
    issuer: 'Chase',
    annualFee: 95,
    rewardStructure: [
      { category: 'Travel', rate: 2 },
      { category: 'Dining', rate: 2 },
      { category: 'Everything Else', rate: 1 }
    ],
    signUpBonus: {
      amount: 60000,
      spending: 4000,
      timeframe: 3
    },
    benefits: ['Travel insurance', '1:1 point transfer to partners', 'No foreign transaction fees']
  },
  {
    id: 'chase-sapphire-reserve',
    name: 'Sapphire Reserve',
    issuer: 'Chase',
    annualFee: 550,
    rewardStructure: [
      { category: 'Travel', rate: 3 },
      { category: 'Dining', rate: 3 },
      { category: 'Everything Else', rate: 1 }
    ],
    signUpBonus: {
      amount: 60000,
      spending: 4000,
      timeframe: 3
    },
    benefits: ['$300 travel credit', 'Priority Pass lounge access', 'Travel insurance']
  },
  {
    id: 'amex-gold',
    name: 'Gold Card',
    issuer: 'American Express',
    annualFee: 250,
    rewardStructure: [
      { category: 'Dining', rate: 4 },
      { category: 'Groceries', rate: 4, limit: 25000 },
      { category: 'Everything Else', rate: 1 }
    ],
    signUpBonus: {
      amount: 60000,
      spending: 4000,
      timeframe: 6
    },
    benefits: ['$120 dining credit', '$120 Uber credit', 'No foreign transaction fees']
  },
  {
    id: 'amex-platinum',
    name: 'Platinum Card',
    issuer: 'American Express',
    annualFee: 695,
    rewardStructure: [
      { category: 'Travel', rate: 5 },
      { category: 'Everything Else', rate: 1 }
    ],
    signUpBonus: {
      amount: 80000,
      spending: 6000,
      timeframe: 6
    },
    benefits: ['$200 airline credit', '$200 hotel credit', 'Centurion lounge access']
  },
  {
    id: 'chase-freedom-unlimited',
    name: 'Freedom Unlimited',
    issuer: 'Chase',
    annualFee: 0,
    rewardStructure: [
      { category: 'Everything Else', rate: 1.5 }
    ],
    signUpBonus: {
      amount: 20000,
      spending: 500,
      timeframe: 3
    },
    benefits: ['No annual fee', 'Cell phone protection', 'Extended warranty']
  },
  {
    id: 'chase-freedom-flex',
    name: 'Freedom Flex',
    issuer: 'Chase',
    annualFee: 0,
    rewardStructure: [
      { category: 'Groceries', rate: 5, limit: 1500, isRotating: true },
      { category: 'Dining', rate: 3 },
      { category: 'Everything Else', rate: 1 }
    ],
    signUpBonus: {
      amount: 20000,
      spending: 500,
      timeframe: 3
    },
    benefits: ['No annual fee', 'Rotating 5% categories', 'Cell phone protection']
  },
  {
    id: 'discover-it-cash-back',
    name: 'Discover it Cash Back',
    issuer: 'Discover',
    annualFee: 0,
    rewardStructure: [
      { category: 'Gas', rate: 5, limit: 1500, isRotating: true },
      { category: 'Everything Else', rate: 1 }
    ],
    signUpBonus: {
      amount: 0,
      spending: 0,
      timeframe: 0
    },
    benefits: ['No annual fee', 'Cashback match first year', 'No foreign transaction fees']
  },
  {
    id: 'citi-double-cash',
    name: 'Double Cash Card',
    issuer: 'Citi',
    annualFee: 0,
    rewardStructure: [
      { category: 'Everything Else', rate: 2 }
    ],
    benefits: ['No annual fee', 'Simple 2% on everything', 'No spending limits']
  }
];

export const getCardsByIssuer = () => {
  const issuers = new Map<string, CreditCard[]>();
  
  CARD_DATABASE.forEach(card => {
    if (!issuers.has(card.issuer)) {
      issuers.set(card.issuer, []);
    }
    issuers.get(card.issuer)!.push(card);
  });
  
  return issuers;
};