import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Search, CreditCard as CreditCardIcon } from 'lucide-react';
import { CARD_DATABASE, getCardsByIssuer } from '@/data/cardDatabase';
import { useCardStore } from '@/hooks/useCardStore';
import { CreditCard } from '@/types/card';

export function AddCardDialog() {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { addCard, userCards } = useCardStore();
  
  const cardsByIssuer = getCardsByIssuer();
  const userCardIds = new Set(userCards.map(card => card.id));

  const filteredCards = CARD_DATABASE.filter(card =>
    !userCardIds.has(card.id) &&
    (card.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
     card.issuer.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleAddCard = (card: CreditCard) => {
    addCard(card);
    setOpen(false);
    setSearchTerm('');
  };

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

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-primary hover:opacity-90 shadow-primary">
          <Plus className="w-4 h-4 mr-2" />
          Add Credit Card
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <CreditCardIcon className="w-5 h-5" />
            <span>Add Credit Card</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search for your credit card..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="overflow-y-auto max-h-96 space-y-3">
            {filteredCards.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <CreditCardIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No cards found matching your search.</p>
                <p className="text-sm">Try a different search term.</p>
              </div>
            ) : (
              filteredCards.map((card) => (
                <Card key={card.id} className="p-4 hover:shadow-card-hover transition-all cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 flex-1">
                      <div className={`w-3 h-3 rounded-full ${getIssuerColor(card.issuer)}`} />
                      <div className="flex-1">
                        <h4 className="font-medium text-card-foreground">{card.name}</h4>
                        <p className="text-sm text-muted-foreground">{card.issuer}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge variant={card.annualFee === 0 ? "secondary" : "outline"} className="text-xs">
                            {card.annualFee === 0 ? 'No Fee' : `$${card.annualFee} fee`}
                          </Badge>
                          {card.signUpBonus && card.signUpBonus.amount > 0 && (
                            <Badge variant="outline" className="text-xs bg-warning-light text-warning">
                              {card.signUpBonus.amount.toLocaleString()} pts bonus
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleAddCard(card)}
                      className="bg-gradient-primary hover:opacity-90"
                    >
                      Add
                    </Button>
                  </div>
                  
                  <div className="mt-3 pt-3 border-t border-border">
                    <div className="flex flex-wrap gap-1">
                      {card.rewardStructure.slice(0, 3).map((reward, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {reward.category}: {reward.rate}%
                        </Badge>
                      ))}
                      {card.rewardStructure.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{card.rewardStructure.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}