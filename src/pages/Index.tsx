import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CreditCard, BarChart3, Zap, TrendingUp, Target, Shield } from 'lucide-react';
import { CreditCardItem } from '@/components/CreditCardItem';
import { AddCardDialog } from '@/components/AddCardDialog';
import { CheckoutSimulator } from '@/components/CheckoutSimulator';
import { AnalyticsDashboard } from '@/components/AnalyticsDashboard';
import { useCardStore } from '@/hooks/useCardStore';

const Index = () => {
  const [activeTab, setActiveTab] = useState('portfolio');
  const { userCards } = useCardStore();

  const features = [
    {
      icon: CreditCard,
      title: 'Smart Card Management',
      description: 'Organize and track all your credit cards in one place',
    },
    {
      icon: Zap,
      title: 'Instant Recommendations',
      description: 'Get optimal card suggestions for every purchase',
    },
    {
      icon: BarChart3,
      title: 'Rewards Analytics',
      description: 'Track your optimization performance over time',
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'All data stored locally - no card numbers required',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <CreditCard className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Credit Card Optimizer</h1>
                <p className="text-sm text-muted-foreground">Maximize your rewards on every purchase</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="bg-success-light text-success">
                <TrendingUp className="w-3 h-3 mr-1" />
                Beta
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-card shadow-card">
            <TabsTrigger value="portfolio" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <CreditCard className="w-4 h-4 mr-2" />
              My Cards
            </TabsTrigger>
            <TabsTrigger value="optimizer" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Zap className="w-4 h-4 mr-2" />
              Optimizer
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="portfolio" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Card Portfolio</h2>
                <p className="text-muted-foreground">
                  {userCards.length === 0 
                    ? 'Add your credit cards to get started'
                    : `Managing ${userCards.length} card${userCards.length !== 1 ? 's' : ''}`
                  }
                </p>
              </div>
              <AddCardDialog />
            </div>

            {userCards.length === 0 ? (
              <div className="text-center py-12">
                <Card className="p-8 bg-gradient-card shadow-card max-w-2xl mx-auto">
                  <CreditCard className="w-16 h-16 mx-auto mb-6 text-muted-foreground opacity-50" />
                  <h3 className="text-2xl font-semibold text-card-foreground mb-4">
                    Welcome to Credit Card Optimizer
                  </h3>
                  <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                    Start by adding your credit cards to unlock personalized recommendations 
                    and maximize your rewards on every purchase.
                  </p>
                  
                  <div className="grid gap-4 md:grid-cols-2 mb-8">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3 text-left">
                        <div className="p-2 bg-primary-light rounded-lg flex-shrink-0">
                          <feature.icon className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium text-card-foreground">{feature.title}</h4>
                          <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <AddCardDialog />
                </Card>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {userCards.map((card) => (
                  <CreditCardItem key={card.id} card={card} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="optimizer">
            <CheckoutSimulator />
          </TabsContent>

          <TabsContent value="analytics">
            <AnalyticsDashboard />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;
