interface CropSuitability {
  crop: string;
  suitability: number;
  expectedYield: string;
  profitMargin: string;
  sustainabilityScore: number;
}

interface SoilConditions {
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  moisture: number;
  temperature: number;
}

export function predictBestCrops(conditions: SoilConditions): CropSuitability[] {
  const crops: CropSuitability[] = [];
  
  // Wheat prediction
  if (conditions.ph >= 6.0 && conditions.ph <= 7.5 && conditions.moisture >= 50) {
    crops.push({
      crop: 'Wheat',
      suitability: calculateSuitability(conditions, { ph: [6.0, 7.5], moisture: [50, 70] }),
      expectedYield: '4.2 tons/hectare',
      profitMargin: '₹35,000/hectare',
      sustainabilityScore: 85
    });
  }
  
  // Rice prediction
  if (conditions.moisture >= 70 && conditions.temperature >= 20) {
    crops.push({
      crop: 'Rice',
      suitability: calculateSuitability(conditions, { moisture: [70, 90], temperature: [20, 35] }),
      expectedYield: '5.5 tons/hectare',
      profitMargin: '₹42,000/hectare',
      sustainabilityScore: 70
    });
  }
  
  // Corn prediction
  if (conditions.ph >= 5.8 && conditions.ph <= 7.0 && conditions.nitrogen >= 60) {
    crops.push({
      crop: 'Corn',
      suitability: calculateSuitability(conditions, { ph: [5.8, 7.0], nitrogen: [60, 90] }),
      expectedYield: '8.0 tons/hectare',
      profitMargin: '₹38,000/hectare',
      sustainabilityScore: 80
    });
  }
  
  // Pulses prediction
  if (conditions.ph >= 6.0 && conditions.ph <= 7.5 && conditions.phosphorus >= 50) {
    crops.push({
      crop: 'Pulses',
      suitability: calculateSuitability(conditions, { ph: [6.0, 7.5], phosphorus: [50, 80] }),
      expectedYield: '1.8 tons/hectare',
      profitMargin: '₹45,000/hectare',
      sustainabilityScore: 95
    });
  }
  
  // Cotton prediction
  if (conditions.ph >= 5.8 && conditions.ph <= 8.2 && conditions.temperature >= 21) {
    crops.push({
      crop: 'Cotton',
      suitability: calculateSuitability(conditions, { ph: [5.8, 8.2], temperature: [21, 30] }),
      expectedYield: '2.5 tons/hectare',
      profitMargin: '₹52,000/hectare',
      sustainabilityScore: 75
    });
  }
  
  return crops.sort((a, b) => b.suitability - a.suitability);
}

function calculateSuitability(
  conditions: SoilConditions,
  optimalRanges: { [key: string]: [number, number] }
): number {
  let totalScore = 0;
  let factors = 0;
  
  for (const [factor, range] of Object.entries(optimalRanges)) {
    const value = conditions[factor as keyof SoilConditions];
    const [min, max] = range;
    
    if (value >= min && value <= max) {
      const midpoint = (min + max) / 2;
      const distance = Math.abs(value - midpoint);
      const maxDistance = (max - min) / 2;
      const score = 100 * (1 - distance / maxDistance);
      totalScore += score;
    } else {
      const distance = value < min ? min - value : value - max;
      const score = Math.max(0, 100 - distance * 10);
      totalScore += score;
    }
    factors++;
  }
  
  return Math.round(totalScore / factors);
}