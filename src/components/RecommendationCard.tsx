import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Copy, CheckCircle, Star } from 'lucide-react';
import { PurchaseRecommendation } from '@/types/card';
import { useState } from 'react';

interface RecommendationCardProps {
  recommendation: PurchaseRecommendation;
  rank: number;
  amount: number;
}

export function RecommendationCard({ recommendation, rank, amount }: RecommendationCardProps) {
  const [copied, setCopied] = useState(false);
  
  const { card, expectedReturn, reasoning } = recommendation;

  const getIssuerColor = (issuer: string) => {
    switch (issuer.toLowerCase()) {
      case 'chase':
        return 'bg-blue-500';
      case 'american express':
        return 'bg-green-500';
      case 'citi':
        return 'bg-red-500';
      case 'discover':
        return 'bg-orange-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getRankBadge = () => {
    if (rank === 1) return <Badge className="bg-warning text-warning-foreground">🥇 Best Choice</Badge>;
    if (rank === 2) return <Badge variant="secondary">🥈 Good Option</Badge>;
    if (rank === 3) return <Badge variant="outline">🥉 Alternative</Badge>;
    return <Badge variant="outline">#{rank}</Badge>;
  };

  const handleCopyCard = async () => {
    const cardInfo = `${card.issuer} ${card.name}`;
    await navigator.clipboard.writeText(cardInfo);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const returnPercentage = ((expectedReturn / amount) * 100).toFixed(2);

  return (
    <Card className={`p-6 transition-all duration-300 ${
      rank === 1 
        ? 'bg-gradient-card shadow-card-hover border-primary/20' 
        : 'bg-gradient-card shadow-card hover:shadow-card-hover'
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-4 h-4 rounded-full ${getIssuerColor(card.issuer)}`} />
          <div>
            <h3 className="font-semibold text-card-foreground">{card.name}</h3>
            <p className="text-sm text-muted-foreground">{card.issuer}</p>
          </div>
        </div>
        {getRankBadge()}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Expected Return</span>
          <div className="text-right">
            <div className="font-semibold text-success text-lg">
              ${expectedReturn.toFixed(2)}
            </div>
            <div className="text-xs text-muted-foreground">
              {returnPercentage}% back
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-border">
          <p className="text-sm text-muted-foreground mb-2">Why this card:</p>
          <p className="text-sm text-card-foreground">{reasoning}</p>
        </div>

        {card.signUpBonus && card.signUpBonus.amount > 0 && (
          <div className="flex items-center space-x-2 p-2 bg-warning-light rounded-lg">
            <Star className="w-4 h-4 text-warning" />
            <span className="text-sm text-warning font-medium">
              Sign-up bonus: {card.signUpBonus.amount.toLocaleString()} pts available
            </span>
          </div>
        )}

        <Button
          onClick={handleCopyCard}
          variant="outline"
          size="sm"
          className="w-full"
          disabled={copied}
        >
          {copied ? (
            <>
              <CheckCircle className="w-4 h-4 mr-2" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 mr-2" />
              Copy Card Info
            </>
          )}
        </Button>
      </div>
    </Card>
  );
}