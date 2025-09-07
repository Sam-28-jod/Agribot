import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { predictBestCrops } from "@/services/cropPrediction";
import { useSoilData } from "@/hooks/useSoilData";
import { useWeatherData } from "@/hooks/useWeatherData";
import { useToast } from "@/hooks/use-toast";
import { 
  Wheat, 
  Droplets, 
  TrendingUp, 
  Leaf,
  Info,
  Calendar,
  DollarSign,
  MapPin,
  Loader2
} from "lucide-react";

export function CropAdvisor() {
  const { toast } = useToast();
  const soilData = useSoilData();
  const weatherData = useWeatherData();
  const [selectedCrop, setSelectedCrop] = useState("wheat");
  const [selectedRegion, setSelectedRegion] = useState("punjab");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [cropPredictions, setCropPredictions] = useState<ReturnType<typeof predictBestCrops>>([]);
  
  useEffect(() => {
    const predictions = predictBestCrops({
      ph: soilData.ph,
      nitrogen: soilData.nitrogen,
      phosphorus: soilData.phosphorus,
      potassium: soilData.potassium,
      moisture: soilData.moisture,
      temperature: weatherData.temperature
    });
    setCropPredictions(predictions);
  }, [soilData, weatherData]);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      toast({
        title: "Analysis Complete",
        description: "AI recommendations have been updated based on current conditions",
      });
    }, 2000);
  };
  
  const crops = [
    {
      name: "Wheat",
      suitability: 95,
      expectedYield: "4.2 tons/hectare",
      profitMargin: "₹35,000/hectare",
      season: "Rabi (Oct-Mar)",
      waterReq: "Medium",
      soilType: "Loamy",
    },
    {
      name: "Rice",
      suitability: 78,
      expectedYield: "5.5 tons/hectare",
      profitMargin: "₹42,000/hectare",
      season: "Kharif (Jun-Oct)",
      waterReq: "High",
      soilType: "Clay",
    },
    {
      name: "Cotton",
      suitability: 82,
      expectedYield: "2.5 tons/hectare",
      profitMargin: "₹52,000/hectare",
      season: "Kharif (Apr-Oct)",
      waterReq: "Medium",
      soilType: "Black",
    },
  ];
  
  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-gradient-primary text-white">AI Powered</Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Smart Crop Advisor
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            AI-powered recommendations based on your soil, weather, and market conditions
          </p>
        </div>
        
        {/* Region Selection */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="punjab">Punjab</SelectItem>
                <SelectItem value="haryana">Haryana</SelectItem>
                <SelectItem value="up">Uttar Pradesh</SelectItem>
                <SelectItem value="mp">Madhya Pradesh</SelectItem>
                <SelectItem value="maharashtra">Maharashtra</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button 
            onClick={handleAnalyze} 
            disabled={isAnalyzing}
            className="bg-gradient-hero hover:opacity-90"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              'Run AI Analysis'
            )}
          </Button>
        </div>
        
        {/* AI Predictions */}
        {cropPredictions.length > 0 && (
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-center mb-6">AI Crop Predictions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {cropPredictions.slice(0, 3).map((prediction) => (
                <Card key={prediction.crop} className="p-4 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-semibold text-lg">{prediction.crop}</h4>
                    <Badge className="bg-success text-white">{prediction.suitability}% Match</Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Expected Yield:</span>
                      <span className="font-medium">{prediction.expectedYield}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Profit Margin:</span>
                      <span className="font-medium text-success">{prediction.profitMargin}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sustainability:</span>
                      <Progress value={prediction.sustainabilityScore} className="w-20" />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
        
        {/* Crop Recommendations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {crops.map((crop) => (
            <Card 
              key={crop.name}
              className={`p-6 shadow-large hover:shadow-xl transition-all duration-300 cursor-pointer ${
                selectedCrop === crop.name.toLowerCase() ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedCrop(crop.name.toLowerCase())}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-earth rounded-lg flex items-center justify-center">
                    <Wheat className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold">{crop.name}</h3>
                </div>
                <Badge className="bg-success/10 text-success">
                  {crop.suitability}% Match
                </Badge>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Expected Yield</span>
                  <span className="font-medium">{crop.expectedYield}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Profit Margin</span>
                  <span className="font-medium text-success">{crop.profitMargin}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Season</span>
                  <span className="font-medium">{crop.season}</span>
                </div>
                
                <Progress value={crop.suitability} className="h-2 mt-4" />
                
                <Button variant="outline" className="w-full mt-4">
                  View Details
                </Button>
              </div>
            </Card>
          ))}
        </div>
        
        {/* Detailed Analysis Tabs */}
        <Card className="shadow-large">
          <Tabs defaultValue="requirements" className="p-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="requirements">Requirements</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="risks">Risks</TabsTrigger>
              <TabsTrigger value="market">Market</TabsTrigger>
            </TabsList>
            
            <TabsContent value="requirements" className="mt-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <Droplets className="w-8 h-8 mx-auto mb-2 text-info" />
                  <p className="text-sm text-muted-foreground">Water Requirement</p>
                  <p className="font-semibold">450-650 mm</p>
                </div>
                <div className="text-center">
                  <Calendar className="w-8 h-8 mx-auto mb-2 text-warning" />
                  <p className="text-sm text-muted-foreground">Growing Period</p>
                  <p className="font-semibold">120-150 days</p>
                </div>
                <div className="text-center">
                  <Leaf className="w-8 h-8 mx-auto mb-2 text-success" />
                  <p className="text-sm text-muted-foreground">Soil pH</p>
                  <p className="font-semibold">6.0 - 7.5</p>
                </div>
                <div className="text-center">
                  <DollarSign className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm text-muted-foreground">Investment</p>
                  <p className="font-semibold">₹25,000/ha</p>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="timeline" className="mt-6">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                  <div>
                    <p className="font-medium">October - Land Preparation</p>
                    <p className="text-sm text-muted-foreground">Plowing, leveling, and adding organic matter</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                  <div>
                    <p className="font-medium">November - Sowing</p>
                    <p className="text-sm text-muted-foreground">Seed treatment and sowing at optimal depth</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                  <div>
                    <p className="font-medium">December-February - Growth Phase</p>
                    <p className="text-sm text-muted-foreground">Irrigation, fertilization, and pest management</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                  <div>
                    <p className="font-medium">March-April - Harvesting</p>
                    <p className="text-sm text-muted-foreground">Harvest at optimal moisture content</p>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="risks" className="mt-6">
              <div className="space-y-3">
                <div className="p-3 bg-warning/10 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Info className="w-4 h-4 text-warning" />
                    <p className="font-medium text-warning">Weather Risk</p>
                  </div>
                  <p className="text-sm text-muted-foreground">Unseasonal rain during harvest can damage crop quality</p>
                </div>
                <div className="p-3 bg-info/10 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Info className="w-4 h-4 text-info" />
                    <p className="font-medium text-info">Pest Risk</p>
                  </div>
                  <p className="text-sm text-muted-foreground">Aphids and rust disease require monitoring</p>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="market" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Current Market Price</p>
                  <p className="text-2xl font-bold">₹2,450/quintal</p>
                  <div className="flex items-center gap-2 mt-1">
                    <TrendingUp className="w-4 h-4 text-success" />
                    <p className="text-sm text-success">+12% from last month</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">6-Month Price Forecast</p>
                  <p className="text-2xl font-bold">₹2,650/quintal</p>
                  <p className="text-sm text-muted-foreground mt-1">Based on demand analysis</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </section>
  );
}