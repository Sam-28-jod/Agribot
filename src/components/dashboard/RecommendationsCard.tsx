import { Card } from "@/components/ui/card";
import { CheckCircle, AlertCircle, TrendingUp, Sprout } from "lucide-react";

interface Recommendation {
  id: number;
  type: 'success' | 'warning' | 'info';
  title: string;
  description: string;
}

export function RecommendationsCard({ recommendations }: { recommendations: Recommendation[] }) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-success mt-0.5" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-warning mt-0.5" />;
      default:
        return <TrendingUp className="w-4 h-4 text-info mt-0.5" />;
    }
  };

  return (
    <Card className="p-6 shadow-large hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-card-foreground">AI Recommendations</h3>
        <Sprout className="w-5 h-5 text-success" />
      </div>
      
      <div className="space-y-3">
        {recommendations.map((rec) => (
          <div key={rec.id} className="flex items-start gap-2">
            {getIcon(rec.type)}
            <div>
              <p className="text-sm font-medium">{rec.title}</p>
              <p className="text-xs text-muted-foreground">{rec.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}