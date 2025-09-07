import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { SoilAnalysisCard } from "@/components/dashboard/SoilAnalysisCard";
import { WeatherCard } from "@/components/dashboard/WeatherCard";
import { RecommendationsCard } from "@/components/dashboard/RecommendationsCard";
import { MarketPriceCard } from "@/components/dashboard/MarketPriceCard";
import { useWeatherData } from "@/hooks/useWeatherData";
import { useSoilData } from "@/hooks/useSoilData";
import { RefreshCw, Download, Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function Dashboard() {
  const { toast } = useToast();
  const weatherData = useWeatherData();
  const soilData = useSoilData();
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  const recommendations = [
    { id: 1, type: 'success' as const, title: 'Plant Wheat', description: 'Expected yield: 4.2 tons/hectare' },
    { id: 2, type: 'warning' as const, title: 'Apply Fertilizer', description: 'In 2 weeks for optimal growth' },
    { id: 3, type: 'info' as const, title: 'Market Outlook', description: 'Wheat prices up 12% this month' },
  ];
  
  const marketPrices = [
    { crop: 'Wheat', price: '₹2,450/quintal', change: 12, trend: 'up' as const },
    { crop: 'Rice', price: '₹3,200/quintal', change: 8, trend: 'up' as const },
    { crop: 'Cotton', price: '₹5,800/quintal', change: -3, trend: 'down' as const },
    { crop: 'Pulses', price: '₹6,500/quintal', change: 15, trend: 'up' as const },
  ];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      toast({
        title: "Dashboard Refreshed",
        description: "All data has been updated with latest readings",
      });
    }, 1500);
  };

  const handleExport = () => {
    toast({
      title: "Exporting Data",
      description: "Your dashboard report is being generated...",
    });
  };

  const handleShare = () => {
    toast({
      title: "Share Dashboard",
      description: "Dashboard link copied to clipboard!",
    });
  };
  
  return (
    <section className="py-20 bg-gradient-earth">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="text-center md:text-left mb-6 md:mb-0">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Real-Time Farm Dashboard
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Monitor soil conditions, weather patterns, and crop health all in one place
            </p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="icon"
              onClick={handleRefresh}
              disabled={isRefreshing}
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </Button>
            <Button variant="outline" size="icon" onClick={handleExport}>
              <Download className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handleShare}>
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <SoilAnalysisCard data={soilData} />
          <WeatherCard data={weatherData} />
          <RecommendationsCard recommendations={recommendations} />
        </div>
        
        {/* Market Prices and Detailed Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <MarketPriceCard prices={marketPrices} />
          
          {/* Detailed Analysis Tabs */}
          <Card className="shadow-large">
            <Tabs defaultValue="forecast" className="p-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="forecast">7-Day Forecast</TabsTrigger>
                <TabsTrigger value="history">History</TabsTrigger>
                <TabsTrigger value="alerts">Alerts</TabsTrigger>
              </TabsList>
              
              <TabsContent value="forecast" className="mt-6">
                <div className="space-y-3">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                    <div key={day} className="flex justify-between items-center">
                      <span className="text-sm font-medium">{day}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">{26 + i}°C</span>
                        <span className="text-xs text-muted-foreground">
                          {i % 3 === 0 ? '🌧️ Rainy' : i % 2 === 0 ? '☁️ Cloudy' : '☀️ Sunny'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="history" className="mt-6">
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">Past 7 days performance</p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Avg Temperature</span>
                      <span className="text-sm font-medium">27.5°C</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Total Rainfall</span>
                      <span className="text-sm font-medium">12mm</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Soil Health</span>
                      <span className="text-sm font-medium text-success">Excellent</span>
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="alerts" className="mt-6">
                <div className="space-y-3">
                  <div className="p-3 bg-warning/10 rounded-lg">
                    <p className="text-sm font-medium text-warning">Heavy rain expected</p>
                    <p className="text-xs text-muted-foreground mt-1">Thursday - Friday</p>
                  </div>
                  <div className="p-3 bg-info/10 rounded-lg">
                    <p className="text-sm font-medium text-info">Fertilizer reminder</p>
                    <p className="text-xs text-muted-foreground mt-1">Schedule for next week</p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </section>
  );
}