import { useState } from 'react';
import { CropPredictionForm } from '@/components/CropPredictionForm';
import { WeatherDisplay } from '@/components/WeatherDisplay';
import { CropRecommendations } from '@/components/CropRecommendations';
import { getCropRecommendations } from '@/services/cropPredictionService';
import { useToast } from '@/hooks/use-toast';
import heroImage from '@/assets/agriculture-hero.jpg';

interface WeatherData {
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

const Index = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([]);
  const { toast } = useToast();

  const handleFormSubmit = async (formData: any) => {
    setIsLoading(true);
    
    try {
      const soil = {
        nitrogen: parseFloat(formData.nitrogen),
        phosphorus: parseFloat(formData.phosphorus),
        potassium: parseFloat(formData.potassium),
        pH: parseFloat(formData.pH)
      };

      const result = await getCropRecommendations(soil, formData.city, formData.month);
      
      setWeather(result.weather);
      setRecommendations(result.recommendations);
      
      toast({
        title: "Analysis Complete!",
        description: `Found ${result.recommendations.length} crop recommendations for ${formData.city}`,
      });
      
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to get crop recommendations. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-accent/20">
      {/* Hero Section */}
      <div className="relative">
        <div 
          className="h-96 bg-cover bg-center bg-no-repeat relative"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-crop/60" />
          <div className="relative z-10 flex items-center justify-center h-full">
            <div className="text-center text-white max-w-4xl px-6">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
                🌱 Smart Crop Predictor
              </h1>
              <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
                Advanced agricultural intelligence for optimal crop selection and farm management
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12 space-y-12">
        {/* Form Section */}
        <CropPredictionForm onSubmit={handleFormSubmit} isLoading={isLoading} />

        {/* Results Section */}
        {weather && (
          <div className="space-y-8">
            <WeatherDisplay weather={weather} />
            
            {recommendations.length > 0 && (
              <CropRecommendations recommendations={recommendations} />
            )}
          </div>
        )}

        {/* Footer Info */}
        {!weather && (
          <div className="text-center py-12">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                How It Works
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Our AI-powered system analyzes your soil nutrient levels, pH, and local weather conditions 
                to recommend the most suitable crops for your location. Get personalized fertilizer and 
                pesticide recommendations to maximize your harvest yield.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
