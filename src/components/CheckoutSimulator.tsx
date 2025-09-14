import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Zap, TrendingUp } from 'lucide-react';
import { RecommendationCard } from './RecommendationCard';
import { useCardStore } from '@/hooks/useCardStore';
import { calculateOptimalCard } from '@/utils/recommendationEngine';
import { CARD_CATEGORIES } from '@/types/card';

const SAMPLE_MERCHANTS = [
  { name: 'Amazon', category: 'Online Shopping', url: 'amazon.com' },
  { name: 'Target', category: 'Department Stores', url: 'target.com' },
  { name: 'Whole Foods', category: 'Groceries', url: 'wholefoodsmarket.com' },
  { name: 'Shell Gas Station', category: 'Gas', url: 'shell.com' },
  { name: 'Uber Eats', category: 'Dining', url: 'ubereats.com' },
  { name: 'Netflix', category: 'Streaming Services', url: 'netflix.com' },
  { name: 'Best Buy', category: 'Online Shopping', url: 'bestbuy.com' },
  { name: 'Starbucks', category: 'Dining', url: 'starbucks.com' },
];

export function CheckoutSimulator() {
  const [amount, setAmount] = useState<string>('');
  const [selectedMerchant, setSelectedMerchant] = useState<string>('');
  const [customCategory, setCustomCategory] = useState<string>('');
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [showResults, setShowResults] = useState(false);
  
  const { getActiveCards } = useCardStore();

  const handleSimulate = () => {
    const activeCards = getActiveCards();
    const purchaseAmount = parseFloat(amount);
    
    if (!purchaseAmount || activeCards.length === 0) return;

    let merchant;
    if (selectedMerchant && selectedMerchant !== 'custom') {
      const found = SAMPLE_MERCHANTS.find(m => m.name === selectedMerchant);
      merchant = found ? {
        name: found.name,
        category: found.category,
        confidence: 0.95
      } : {
        name: 'Unknown Merchant',
        category: customCategory || 'Everything Else',
        confidence: 0.8
      };
    } else {
      merchant = {
        name: 'Custom Purchase',
        category: customCategory || 'Everything Else',
        confidence: 0.8
      };
    }

    const recs = calculateOptimalCard(activeCards, merchant, purchaseAmount);
    setRecommendations(recs);
    setShowResults(true);
  };

  const totalPotentialSavings = recommendations.length > 0 
    ? (recommendations[0]?.expectedReturn || 0) - (recommendations[recommendations.length - 1]?.expectedReturn || 0)
    : 0;

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-gradient-card shadow-card">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 bg-primary-light rounded-lg">
            <ShoppingCart className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-card-foreground">Checkout Simulator</h2>
            <p className="text-muted-foreground">Test different purchase scenarios</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-card-foreground">Purchase Amount</label>
            <Input
              type="number"
              placeholder="$0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="text-lg"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-card-foreground">Merchant (Optional)</label>
            <Select value={selectedMerchant} onValueChange={setSelectedMerchant}>
              <SelectTrigger>
                <SelectValue placeholder="Select a merchant" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="custom">Custom/Other</SelectItem>
                {SAMPLE_MERCHANTS.map((merchant) => (
                  <SelectItem key={merchant.name} value={merchant.name}>
                    {merchant.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {(!selectedMerchant || selectedMerchant === '' || selectedMerchant === 'custom') && (
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-card-foreground">Category</label>
              <Select value={customCategory} onValueChange={setCustomCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select purchase category" />
                </SelectTrigger>
                <SelectContent>
                  {CARD_CATEGORIES.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        <Button
          onClick={handleSimulate}
          disabled={!amount || parseFloat(amount) <= 0}
          className="w-full mt-6 bg-gradient-primary hover:opacity-90 shadow-primary"
          size="lg"
        >
          <Zap className="w-4 h-4 mr-2" />
          Get Recommendations
        </Button>
      </Card>

      {showResults && recommendations.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Recommendations</h3>
            {totalPotentialSavings > 0 && (
              <Badge className="bg-success text-success-foreground">
                <TrendingUp className="w-3 h-3 mr-1" />
                Save ${totalPotentialSavings.toFixed(2)} by choosing wisely
              </Badge>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {recommendations.slice(0, 3).map((rec, index) => (
              <RecommendationCard
                key={rec.card.id}
                recommendation={rec}
                rank={index + 1}
                amount={parseFloat(amount)}
              />
            ))}
          </div>
        </div>
      )}

      {showResults && recommendations.length === 0 && (
        <Card className="p-6 text-center">
          <ShoppingCart className="w-12 h-12 mx-auto mb-3 text-muted-foreground opacity-50" />
          <h3 className="font-medium text-card-foreground mb-2">No Active Cards</h3>
          <p className="text-muted-foreground">Add some credit cards to get recommendations!</p>
        </Card>
      )}
    </div>
  );
}