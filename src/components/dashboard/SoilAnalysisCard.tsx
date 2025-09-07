import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Droplets } from "lucide-react";

interface SoilData {
  moisture: number;
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  recommendation: string;
}

export function SoilAnalysisCard({ data }: { data: SoilData }) {
  const getNutrientLevel = (value: number) => {
    if (value >= 80) return { label: "High", color: "bg-success" };
    if (value >= 50) return { label: "Medium", color: "bg-warning" };
    return { label: "Low", color: "bg-destructive" };
  };

  return (
    <Card className="p-6 shadow-large hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-card-foreground">Soil Analysis</h3>
        <Droplets className="w-5 h-5 text-info" />
      </div>
      
      <div className="space-y-4">
        <div>
          <div className="flex justify-between mb-2">
            <span className="text-sm text-muted-foreground">Moisture Level</span>
            <span className="text-sm font-medium">{data.moisture}%</span>
          </div>
          <Progress value={data.moisture} className="h-2" />
        </div>
        
        <div>
          <div className="flex justify-between mb-2">
            <span className="text-sm text-muted-foreground">pH Level</span>
            <span className="text-sm font-medium">{data.ph}</span>
          </div>
          <Progress value={data.ph * 10} className="h-2" />
        </div>
        
        <div>
          <div className="flex justify-between mb-2">
            <span className="text-sm text-muted-foreground">Nitrogen</span>
            <span className="text-sm font-medium">{getNutrientLevel(data.nitrogen).label}</span>
          </div>
          <Progress value={data.nitrogen} className="h-2" />
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <span className="text-sm text-muted-foreground">Phosphorus</span>
            <span className="text-sm font-medium">{getNutrientLevel(data.phosphorus).label}</span>
          </div>
          <Progress value={data.phosphorus} className="h-2" />
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <span className="text-sm text-muted-foreground">Potassium</span>
            <span className="text-sm font-medium">{getNutrientLevel(data.potassium).label}</span>
          </div>
          <Progress value={data.potassium} className="h-2" />
        </div>
        
        <Badge className="w-full justify-center bg-success text-white">
          {data.recommendation}
        </Badge>
      </div>
    </Card>
  );
}