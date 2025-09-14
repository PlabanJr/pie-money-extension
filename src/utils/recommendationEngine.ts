import { UserCard, PurchaseRecommendation, Merchant } from '@/types/card';

export function calculateOptimalCard(
  cards: UserCard[],
  merchant: Merchant,
  amount: number
): PurchaseRecommendation[] {
  const recommendations: PurchaseRecommendation[] = [];
  
  cards.forEach(card => {
    let bestRate = 0;
    let matchingCategory = 'Everything Else';
    
    // Find the best reward rate for this merchant category
    card.rewardStructure.forEach(reward => {
      if (reward.category === merchant.category || reward.category === 'Everything Else') {
        if (reward.rate > bestRate) {
          bestRate = reward.rate;
          matchingCategory = reward.category;
        }
      }
    });
    
    const expectedReturn = (amount * bestRate) / 100;
    
    let reasoning = `Earns ${bestRate}% on ${matchingCategory}`;
    if (matchingCategory === merchant.category) {
      reasoning += ` (matches ${merchant.name})`;
    }
    
    // Add bonus considerations
    if (card.signUpBonus && card.signUpBonus.amount > 0) {
      reasoning += ` • Sign-up bonus available`;
    }
    
    // Add annual fee consideration
    if (card.annualFee > 0) {
      reasoning += ` • $${card.annualFee} annual fee`;
    }
    
    recommendations.push({
      card,
      expectedReturn,
      reasoning,
      category: matchingCategory,
    });
  });
  
  // Sort by expected return (highest first)
  return recommendations.sort((a, b) => b.expectedReturn - a.expectedReturn);
}

export function detectMerchantFromUrl(url: string): Merchant {
  const merchants = [
    { name: 'Amazon', category: 'Online Shopping', domains: ['amazon.com'] },
    { name: 'Target', category: 'Department Stores', domains: ['target.com'] },
    { name: 'Walmart', category: 'Groceries', domains: ['walmart.com'] },
    { name: 'Best Buy', category: 'Online Shopping', domains: ['bestbuy.com'] },
    { name: 'Home Depot', category: 'Online Shopping', domains: ['homedepot.com'] },
    { name: 'Costco', category: 'Groceries', domains: ['costco.com'] },
    { name: 'Uber Eats', category: 'Dining', domains: ['ubereats.com'] },
    { name: 'DoorDash', category: 'Dining', domains: ['doordash.com'] },
    { name: 'Netflix', category: 'Streaming Services', domains: ['netflix.com'] },
    { name: 'Spotify', category: 'Streaming Services', domains: ['spotify.com'] },
  ];
  
  for (const merchant of merchants) {
    if (merchant.domains.some(domain => url.includes(domain))) {
      return {
        name: merchant.name,
        category: merchant.category,
        confidence: 0.95,
      };
    }
  }
  
  // Default fallback
  return {
    name: 'Unknown Merchant',
    category: 'Everything Else',
    confidence: 0.5,
  };
}