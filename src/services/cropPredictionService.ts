// Mock service for crop prediction - In a real app, this would connect to ML models and weather APIs

interface SoilData {
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  pH: number;
}

interface WeatherConditions {
  temperature: number;
  humidity: number;
  rainfall: number;
  city: string;
  month: string;
}

interface CropRecommendation {
  name: string;
  suitability: number;
  reason: string;
  fertilizers: Array<{
    name: string;
    npk: string;
    purpose: string;
  }>;
  pesticides: Array<{
    name: string;
    type: 'pesticide' | 'herbicide' | 'fungicide';
    purpose: string;
  }>;
}

// Mock weather data based on city and month
const getMockWeatherData = (city: string, month: string): WeatherConditions => {
  const weatherPatterns: Record<string, any> = {
    'January': { temp: 15, humidity: 65, rainfall: 25 },
    'February': { temp: 18, humidity: 60, rainfall: 20 },
    'March': { temp: 24, humidity: 55, rainfall: 15 },
    'April': { temp: 30, humidity: 50, rainfall: 10 },
    'May': { temp: 35, humidity: 45, rainfall: 30 },
    'June': { temp: 32, humidity: 75, rainfall: 150 },
    'July': { temp: 28, humidity: 85, rainfall: 200 },
    'August': { temp: 27, humidity: 85, rainfall: 180 },
    'September': { temp: 29, humidity: 75, rainfall: 120 },
    'October': { temp: 26, humidity: 65, rainfall: 60 },
    'November': { temp: 22, humidity: 60, rainfall: 20 },
    'December': { temp: 17, humidity: 65, rainfall: 15 }
  };

  const pattern = weatherPatterns[month] || weatherPatterns['June'];
  
  return {
    temperature: pattern.temp,
    humidity: pattern.humidity,
    rainfall: pattern.rainfall,
    city,
    month
  };
};

// Crop database with recommendations
const cropDatabase: Record<string, any> = {
  'Rice': {
    idealN: [40, 80],
    idealP: [20, 40],
    idealK: [30, 60],
    idealPH: [5.5, 7.0],
    idealTemp: [25, 35],
    idealHumidity: [70, 90],
    minRainfall: 100,
    fertilizers: [
      { name: 'Urea (46-0-0)', npk: '46-0-0', purpose: 'Primary nitrogen source for vegetative growth' },
      { name: 'Single Super Phosphate', npk: '0-16-0', purpose: 'Promotes root development and tillering' },
      { name: 'Muriate of Potash', npk: '0-0-60', purpose: 'Improves grain filling and disease resistance' }
    ],
    pesticides: [
      { name: 'Chlorpyrifos', type: 'pesticide', purpose: 'Controls stem borers and leaf folder' },
      { name: '2,4-D', type: 'herbicide', purpose: 'Controls broad-leaf weeds' },
      { name: 'Tricyclazole', type: 'fungicide', purpose: 'Prevents blast disease' }
    ]
  },
  'Wheat': {
    idealN: [50, 100],
    idealP: [25, 50],
    idealK: [25, 50],
    idealPH: [6.0, 7.5],
    idealTemp: [15, 25],
    idealHumidity: [50, 70],
    minRainfall: 50,
    fertilizers: [
      { name: 'NPK 12-32-16', npk: '12-32-16', purpose: 'Balanced nutrition for optimal growth' },
      { name: 'Ammonium Sulphate', npk: '21-0-0', purpose: 'Provides nitrogen and sulfur for protein synthesis' },
      { name: 'DAP (Diammonium Phosphate)', npk: '18-46-0', purpose: 'Essential for root development and early growth' }
    ],
    pesticides: [
      { name: 'Imidacloprid', type: 'pesticide', purpose: 'Controls aphids and thrips' },
      { name: 'Sulfosulfuron', type: 'herbicide', purpose: 'Controls grassy weeds like Phalaris minor' },
      { name: 'Propiconazole', type: 'fungicide', purpose: 'Prevents rust and powdery mildew' }
    ]
  },
  'Corn (Maize)': {
    idealN: [80, 150],
    idealP: [30, 60],
    idealK: [40, 80],
    idealPH: [6.0, 6.8],
    idealTemp: [20, 30],
    idealHumidity: [60, 80],
    minRainfall: 80,
    fertilizers: [
      { name: 'NPK 20-20-0-13', npk: '20-20-0', purpose: 'Starter fertilizer with sulfur for early growth' },
      { name: 'Urea (46-0-0)', npk: '46-0-0', purpose: 'Side dressing for rapid vegetative growth' },
      { name: 'Potassium Chloride', npk: '0-0-60', purpose: 'Improves stalk strength and grain quality' }
    ],
    pesticides: [
      { name: 'Carbofuran', type: 'pesticide', purpose: 'Controls rootworm and cutworm' },
      { name: 'Atrazine', type: 'herbicide', purpose: 'Pre and post-emergence weed control' },
      { name: 'Metalaxyl', type: 'fungicide', purpose: 'Prevents downy mildew and damping off' }
    ]
  },
  'Cotton': {
    idealN: [60, 120],
    idealP: [20, 40],
    idealK: [30, 60],
    idealPH: [5.8, 8.0],
    idealTemp: [25, 35],
    idealHumidity: [50, 80],
    minRainfall: 70,
    fertilizers: [
      { name: 'NPK 17-17-17', npk: '17-17-17', purpose: 'Balanced nutrition for vegetative and reproductive growth' },
      { name: 'Calcium Ammonium Nitrate', npk: '26-0-0', purpose: 'Provides nitrogen and calcium for fiber quality' },
      { name: 'Potassium Sulphate', npk: '0-0-50', purpose: 'Improves fiber strength and lint quality' }
    ],
    pesticides: [
      { name: 'Thiamethoxam', type: 'pesticide', purpose: 'Controls bollworm and whitefly' },
      { name: 'Pendimethalin', type: 'herbicide', purpose: 'Pre-emergence weed control' },
      { name: 'Copper Oxychloride', type: 'fungicide', purpose: 'Prevents bacterial and fungal diseases' }
    ]
  },
  'Sugarcane': {
    idealN: [100, 200],
    idealP: [40, 80],
    idealK: [60, 120],
    idealPH: [6.0, 7.5],
    idealTemp: [25, 32],
    idealHumidity: [70, 85],
    minRainfall: 150,
    fertilizers: [
      { name: 'NPK 15-15-15', npk: '15-15-15', purpose: 'Balanced nutrition for sustained growth' },
      { name: 'Urea (46-0-0)', npk: '46-0-0', purpose: 'Split application for continuous nitrogen supply' },
      { name: 'Rock Phosphate', npk: '0-30-0', purpose: 'Slow-release phosphorus for long-term availability' }
    ],
    pesticides: [
      { name: 'Fipronil', type: 'pesticide', purpose: 'Controls termites and early shoot borer' },
      { name: 'Metribuzin', type: 'herbicide', purpose: 'Controls broad-spectrum weeds' },
      { name: 'Carbendazim', type: 'fungicide', purpose: 'Prevents red rot and smut diseases' }
    ]
  },
  'Soybean': {
    idealN: [20, 40],
    idealP: [30, 60],
    idealK: [40, 80],
    idealPH: [6.0, 7.0],
    idealTemp: [20, 30],
    idealHumidity: [60, 80],
    minRainfall: 90,
    fertilizers: [
      { name: 'Starter NPK 10-26-26', npk: '10-26-26', purpose: 'Low nitrogen starter for nodulation support' },
      { name: 'Single Super Phosphate', npk: '0-16-0', purpose: 'Promotes root nodulation and pod development' },
      { name: 'Muriate of Potash', npk: '0-0-60', purpose: 'Improves seed quality and oil content' }
    ],
    pesticides: [
      { name: 'Lambda-cyhalothrin', type: 'pesticide', purpose: 'Controls pod borers and defoliators' },
      { name: 'Imazethapyr', type: 'herbicide', purpose: 'Post-emergence broad-spectrum weed control' },
      { name: 'Azoxystrobin', type: 'fungicide', purpose: 'Prevents rust and leaf spot diseases' }
    ]
  }
};

const calculateSuitability = (
  crop: string,
  soil: SoilData,
  weather: WeatherConditions
): number => {
  const cropData = cropDatabase[crop];
  if (!cropData) return 0;

  let score = 0;
  let factors = 0;

  // Nitrogen suitability
  if (soil.nitrogen >= cropData.idealN[0] && soil.nitrogen <= cropData.idealN[1]) {
    score += 20;
  } else {
    const distance = Math.min(
      Math.abs(soil.nitrogen - cropData.idealN[0]),
      Math.abs(soil.nitrogen - cropData.idealN[1])
    );
    score += Math.max(0, 20 - distance * 0.5);
  }
  factors++;

  // Phosphorus suitability
  if (soil.phosphorus >= cropData.idealP[0] && soil.phosphorus <= cropData.idealP[1]) {
    score += 20;
  } else {
    const distance = Math.min(
      Math.abs(soil.phosphorus - cropData.idealP[0]),
      Math.abs(soil.phosphorus - cropData.idealP[1])
    );
    score += Math.max(0, 20 - distance * 0.8);
  }
  factors++;

  // Potassium suitability
  if (soil.potassium >= cropData.idealK[0] && soil.potassium <= cropData.idealK[1]) {
    score += 20;
  } else {
    const distance = Math.min(
      Math.abs(soil.potassium - cropData.idealK[0]),
      Math.abs(soil.potassium - cropData.idealK[1])
    );
    score += Math.max(0, 20 - distance * 0.8);
  }
  factors++;

  // pH suitability
  if (soil.pH >= cropData.idealPH[0] && soil.pH <= cropData.idealPH[1]) {
    score += 15;
  } else {
    const distance = Math.min(
      Math.abs(soil.pH - cropData.idealPH[0]),
      Math.abs(soil.pH - cropData.idealPH[1])
    );
    score += Math.max(0, 15 - distance * 5);
  }
  factors++;

  // Temperature suitability
  if (weather.temperature >= cropData.idealTemp[0] && weather.temperature <= cropData.idealTemp[1]) {
    score += 15;
  } else {
    const distance = Math.min(
      Math.abs(weather.temperature - cropData.idealTemp[0]),
      Math.abs(weather.temperature - cropData.idealTemp[1])
    );
    score += Math.max(0, 15 - distance * 0.5);
  }
  factors++;

  // Humidity suitability
  if (weather.humidity >= cropData.idealHumidity[0] && weather.humidity <= cropData.idealHumidity[1]) {
    score += 10;
  } else {
    const distance = Math.min(
      Math.abs(weather.humidity - cropData.idealHumidity[0]),
      Math.abs(weather.humidity - cropData.idealHumidity[1])
    );
    score += Math.max(0, 10 - distance * 0.2);
  }
  factors++;

  return Math.round(score);
};

const generateReason = (crop: string, suitability: number): string => {
  if (suitability >= 85) {
    return `Excellent conditions for ${crop}. Soil nutrients and climate conditions are optimal for high yield.`;
  } else if (suitability >= 70) {
    return `Very good conditions for ${crop}. Most parameters are favorable with minor adjustments needed.`;
  } else if (suitability >= 55) {
    return `Good conditions for ${crop}. Some soil amendments or management practices may improve yields.`;
  } else if (suitability >= 40) {
    return `Fair conditions for ${crop}. Significant soil improvement and careful management required.`;
  } else {
    return `Challenging conditions for ${crop}. Consider alternative crops or major soil amendments.`;
  }
};

export const getCropRecommendations = async (
  soil: SoilData,
  city: string,
  month: string
): Promise<{ weather: WeatherConditions; recommendations: CropRecommendation[] }> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));

  const weather = getMockWeatherData(city, month);
  
  const recommendations: CropRecommendation[] = Object.keys(cropDatabase)
    .map(crop => {
      const suitability = calculateSuitability(crop, soil, weather);
      return {
        name: crop,
        suitability,
        reason: generateReason(crop, suitability),
        fertilizers: cropDatabase[crop].fertilizers,
        pesticides: cropDatabase[crop].pesticides
      };
    })
    .sort((a, b) => b.suitability - a.suitability)
    .slice(0, 3);

  return { weather, recommendations };
};