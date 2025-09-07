import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles, Leaf, TrendingUp, Play } from "lucide-react";
import heroImage from "@/assets/hero-farm.jpg";

export function Hero() {
  const [currentStat, setCurrentStat] = useState(0);
  const stats = [
    { value: "100+", label: "Farmers Connected" },
    { value: "99%", label: "Accuracy Rate" },
    { value: "60%", label: "Yield Increase" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Agricultural landscape at sunrise" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/50" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
          Smart Farming,<br />
          <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Better Harvests
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
          AI-powered agricultural insights for modern farmers. Get real-time soil analysis, 
          weather forecasts, and personalized crop recommendations in your language.
        </p>
        
        {/* Feature Badges */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">
            <Sparkles className="w-4 h-4 mr-2" />
            AI Powered
          </Badge>
          <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">
            <Leaf className="w-4 h-4 mr-2" />
            Sustainable Farming
          </Badge>
          <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">
            <TrendingUp className="w-4 h-4 mr-2" />
            40% Yield Increase
          </Badge>
        </div>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-gradient-hero text-white hover:opacity-90 group"
            onClick={() => document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Start Free Trial
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="border-white/20 text-white hover:bg-white/10 group"
          >
            <Play className="mr-2 w-4 h-4 group-hover:scale-110 transition-transform" />
            Watch Demo
          </Button>
        </div>
        
        {/* Dynamic Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className={`text-center transition-all duration-500 ${
                currentStat === index ? 'scale-110 opacity-100' : 'scale-100 opacity-70'
              }`}
            >
              <p className="text-3xl md:text-4xl font-bold text-white">{stat.value}</p>
              <p className="text-white/80 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}