import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, DollarSign, CreditCard, Target } from 'lucide-react';
import { useCardStore } from '@/hooks/useCardStore';

export function AnalyticsDashboard() {
  const { userCards } = useCardStore();
  
  // Mock analytics data - in a real app this would come from tracking user purchases
  const analytics = {
    totalCards: userCards.length,
    activeCards: userCards.filter(c => c.isActive).length,
    estimatedAnnualValue: userCards.reduce((sum, card) => {
      const maxRate = Math.max(...card.rewardStructure.map(r => r.rate));
      return sum + (maxRate * 100); // Rough estimate
    }, 0),
    potentialSavings: userCards.length * 50, // Mock calculation
    topCategory: 'Dining',
    monthlyOptimization: 85,
  };

  const stats = [
    {
      title: 'Total Cards',
      value: analytics.totalCards,
      description: `${analytics.activeCards} active`,
      icon: CreditCard,
      color: 'text-primary',
      bgColor: 'bg-primary-light',
    },
    {
      title: 'Est. Annual Value',
      value: `$${analytics.estimatedAnnualValue}`,
      description: 'From rewards optimization',
      icon: DollarSign,
      color: 'text-success',
      bgColor: 'bg-success-light',
    },
    {
      title: 'Potential Savings',
      value: `$${analytics.potentialSavings}`,
      description: 'vs. random card usage',
      icon: TrendingUp,
      color: 'text-warning',
      bgColor: 'bg-warning-light',
    },
    {
      title: 'Optimization Rate',
      value: `${analytics.monthlyOptimization}%`,
      description: 'of purchases optimized',
      icon: Target,
      color: 'text-accent',
      bgColor: 'bg-accent-light',
    },
  ];

  const topCategories = [
    { name: 'Dining', value: 4.2, spending: '$1,240' },
    { name: 'Groceries', value: 3.8, spending: '$980' },
    { name: 'Gas', value: 3.1, spending: '$520' },
    { name: 'Travel', value: 2.9, spending: '$2,100' },
    { name: 'Online Shopping', value: 2.1, spending: '$890' },
  ];

  if (userCards.length === 0) {
    return (
      <Card className="p-8 text-center bg-gradient-card shadow-card">
        <TrendingUp className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
        <h3 className="text-lg font-semibold text-card-foreground mb-2">No Analytics Yet</h3>
        <p className="text-muted-foreground">
          Add your first credit card to start seeing optimization insights!
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Analytics Dashboard</h2>
        <p className="text-muted-foreground">Track your credit card optimization performance</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6 bg-gradient-card shadow-card hover:shadow-card-hover transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6 bg-gradient-card shadow-card">
          <h3 className="text-lg font-semibold text-card-foreground mb-4">Top Reward Categories</h3>
          <div className="space-y-3">
            {topCategories.map((category, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Badge variant="outline" className="w-8 h-8 rounded-full p-0 flex items-center justify-center">
                    {index + 1}
                  </Badge>
                  <div>
                    <p className="font-medium text-card-foreground">{category.name}</p>
                    <p className="text-sm text-muted-foreground">{category.spending} spent</p>
                  </div>
                </div>
                <Badge className="bg-success-light text-success">
                  {category.value}% avg
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 bg-gradient-card shadow-card">
          <h3 className="text-lg font-semibold text-card-foreground mb-4">Recent Insights</h3>
          <div className="space-y-4">
            <div className="p-3 bg-success-light rounded-lg">
              <div className="flex items-center space-x-2 mb-1">
                <TrendingUp className="w-4 h-4 text-success" />
                <span className="font-medium text-success">Great optimization!</span>
              </div>
              <p className="text-sm text-success">
                You saved $23.40 this month by using optimal cards
              </p>
            </div>
            
            <div className="p-3 bg-warning-light rounded-lg">
              <div className="flex items-center space-x-2 mb-1">
                <Target className="w-4 h-4 text-warning" />
                <span className="font-medium text-warning">Opportunity</span>
              </div>
              <p className="text-sm text-warning">
                Consider adding a gas rewards card for better returns
              </p>
            </div>

            <div className="p-3 bg-primary-light rounded-lg">
              <div className="flex items-center space-x-2 mb-1">
                <CreditCard className="w-4 h-4 text-primary" />
                <span className="font-medium text-primary">Tip</span>
              </div>
              <p className="text-sm text-primary">
                Your Amex Gold is perfect for dining and groceries
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}