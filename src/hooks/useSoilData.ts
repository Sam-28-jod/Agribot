import { useState, useEffect } from "react";

interface SoilData {
  moisture: number;
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  recommendation: string;
}

export function useSoilData() {
  const [soilData, setSoilData] = useState<SoilData>({
    moisture: 65,
    ph: 6.8,
    nitrogen: 85,
    phosphorus: 60,
    potassium: 70,
    recommendation: 'Optimal for Wheat'
  });

  useEffect(() => {
    // Simulate soil sensor updates
    const interval = setInterval(() => {
      setSoilData(prev => {
        const newMoisture = Math.max(30, Math.min(90, prev.moisture + (Math.random() - 0.5) * 10));
        const newPh = Math.max(5.5, Math.min(8.0, prev.ph + (Math.random() - 0.5) * 0.2));
        
        let recommendation = 'Optimal for Wheat';
        if (newMoisture < 40) recommendation = 'Irrigation needed';
        else if (newPh < 6.0) recommendation = 'Add lime to increase pH';
        else if (newPh > 7.5) recommendation = 'Add sulfur to decrease pH';
        
        return {
          moisture: Math.round(newMoisture),
          ph: Math.round(newPh * 10) / 10,
          nitrogen: Math.round(Math.max(30, Math.min(95, prev.nitrogen + (Math.random() - 0.5) * 5))),
          phosphorus: Math.round(Math.max(30, Math.min(95, prev.phosphorus + (Math.random() - 0.5) * 5))),
          potassium: Math.round(Math.max(30, Math.min(95, prev.potassium + (Math.random() - 0.5) * 5))),
          recommendation
        };
      });
    }, 15000); // Update every 15 seconds

    return () => clearInterval(interval);
  }, []);

  return soilData;
}