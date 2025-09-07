import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Satellite, 
  Brain, 
  BarChart3, 
  Shield,
  Wifi,
  Users
} from "lucide-react";

const features = [
  {
    icon: Satellite,
    title: "Satellite Data Integration",
    description: "Real-time soil and crop monitoring using advanced satellite imagery and IoT sensors",
    badge: "Advanced Tech",
    color: "text-info"
  },
  {
    icon: Brain,
    title: "AI-Powered Insights",
    description: "Machine learning algorithms provide personalized crop recommendations and yield predictions",
    badge: "Smart AI",
    color: "text-primary"
  },
  {
    icon: BarChart3,
    title: "Market Intelligence",
    description: "Live market prices, demand trends, and profit margin calculations for informed decisions",
    badge: "Real-time",
    color: "text-warning"
  },
  {
    icon: Shield,
    title: "Pest & Disease Detection",
    description: "Image-based identification of crop diseases with treatment recommendations",
    badge: "Protection",
    color: "text-destructive"
  },
  {
    icon: Wifi,
    title: "Offline Capability",
    description: "Works in low-connectivity areas with smart data synchronization when online",
    badge: "Always Available",
    color: "text-success"
  },
  {
    icon: Users,
    title: "Community Support",
    description: "Connect with local farmers, share experiences, and learn best practices",
    badge: "Network",
    color: "text-accent"
  }
];

export function Features() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4">Platform Features</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Everything You Need for Smart Farming
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive tools and insights to maximize your agricultural productivity
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index}
                className="p-6 shadow-medium hover:shadow-large transition-all duration-300 hover:scale-105 group"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br from-${feature.color}/10 to-${feature.color}/5 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  
                  <div className="flex-1">
                    <Badge variant="outline" className="mb-2 text-xs">
                      {feature.badge}
                    </Badge>
                    <h3 className="font-semibold text-lg mb-2 text-card-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}