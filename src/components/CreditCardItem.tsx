import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Trash2, Star, CreditCard as CreditCardIcon } from 'lucide-react';
import { UserCard } from '@/types/card';
import { useCardStore } from '@/hooks/useCardStore';

interface CreditCardItemProps {
  card: UserCard;
}

export function CreditCardItem({ card }: CreditCardItemProps) {
  const { removeCard, toggleCardActive } = useCardStore();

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

  const getBestRewardRate = () => {
    return Math.max(...card.rewardStructure.map(r => r.rate));
  };

  return (
    <Card className="p-6 bg-gradient-card shadow-card hover:shadow-card-hover transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${getIssuerColor(card.issuer)}`} />
          <div>
            <h3 className="font-semibold text-card-foreground">{card.name}</h3>
            <p className="text-sm text-muted-foreground">{card.issuer}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Switch
            checked={card.isActive}
            onCheckedChange={() => toggleCardActive(card.id)}
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => removeCard(card.id)}
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Best Rate</span>
          <Badge variant="secondary" className="bg-success-light text-success font-medium">
            {getBestRewardRate()}% back
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Annual Fee</span>
          <span className="text-sm font-medium text-card-foreground">
            {card.annualFee === 0 ? 'No Fee' : `$${card.annualFee}`}
          </span>
        </div>

        {card.signUpBonus && card.signUpBonus.amount > 0 && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Sign-up Bonus</span>
            <div className="flex items-center space-x-1">
              <Star className="w-3 h-3 text-warning" />
              <span className="text-sm font-medium text-warning">
                {card.signUpBonus.amount.toLocaleString()} pts
              </span>
            </div>
          </div>
        )}

        <div className="pt-2 border-t border-border">
          <span className="text-xs text-muted-foreground">Reward Categories</span>
          <div className="flex flex-wrap gap-1 mt-1">
            {card.rewardStructure.slice(0, 3).map((reward, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {reward.category}: {reward.rate}%
              </Badge>
            ))}
            {card.rewardStructure.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{card.rewardStructure.length - 3} more
              </Badge>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}