import { Card } from "@/components/ui/card";
import { Thermometer, Droplets, Wind, Sun, Cloud, CloudRain } from "lucide-react";

interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  condition: 'sunny' | 'cloudy' | 'rainy';
  forecast: string;
}

export function WeatherCard({ data }: { data: WeatherData }) {
  const getWeatherIcon = () => {
    switch (data.condition) {
      case 'rainy':
        return <CloudRain className="w-8 h-8 text-info" />;
      case 'cloudy':
        return <Cloud className="w-8 h-8 text-muted-foreground" />;
      default:
        return <Sun className="w-8 h-8 text-warning" />;
    }
  };

  return (
    <Card className="p-6 shadow-large hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-card-foreground">Weather Today</h3>
        {getWeatherIcon()}
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Thermometer className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Temperature</span>
          </div>
          <span className="text-2xl font-bold">{data.temperature}°C</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Humidity</span>
          </div>
          <span className="text-lg font-medium">{data.humidity}%</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wind className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Wind Speed</span>
          </div>
          <span className="text-lg font-medium">{data.windSpeed} km/h</span>
        </div>
        
        <div className="pt-2 border-t">
          <p className="text-sm text-muted-foreground">{data.forecast}</p>
        </div>
      </div>
    </Card>
  );
}