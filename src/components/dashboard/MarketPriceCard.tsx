import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";

interface MarketPrice {
  crop: string;
  price: string;
  change: number;
  trend: 'up' | 'down';
}

export function MarketPriceCard({ prices }: { prices: MarketPrice[] }) {
  return (
    <Card className="p-6 shadow-large">
      <h3 className="text-lg font-semibold text-card-foreground mb-4">Market Prices</h3>
      
      <div className="space-y-4">
        {prices.map((item) => (
          <div key={item.crop} className="flex justify-between items-center pb-3 border-b last:border-0">
            <div>
              <p className="font-medium">{item.crop}</p>
              <p className="text-sm text-muted-foreground">Current Price</p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold">{item.price}</p>
              <div className={`flex items-center gap-1 ${item.trend === 'up' ? 'text-success' : 'text-destructive'}`}>
                {item.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                <p className="text-sm">{item.change > 0 ? '+' : ''}{item.change}%</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}