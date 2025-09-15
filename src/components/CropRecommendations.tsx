import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Wheat, Sprout, Shield } from 'lucide-react';

interface Fertilizer {
  name: string;
  npk: string;
  purpose: string;
}

interface Pesticide {
  name: string;
  type: 'pesticide' | 'herbicide' | 'fungicide';
  purpose: string;
}

interface CropRecommendation {
  name: string;
  suitability: number;
  reason: string;
  fertilizers: Fertilizer[];
  pesticides: Pesticide[];
}

interface CropRecommendationsProps {
  recommendations: CropRecommendation[];
}

export const CropRecommendations = ({ recommendations }: CropRecommendationsProps) => {
  const getPesticideIcon = (type: string) => {
    switch (type) {
      case 'pesticide':
        return '🐛';
      case 'herbicide':
        return '🌿';
      case 'fungicide':
        return '🍄';
      default:
        return '🛡️';
    }
  };

  const getPesticideColor = (type: string) => {
    switch (type) {
      case 'pesticide':
        return 'bg-destructive/10 text-destructive';
      case 'herbicide':
        return 'bg-crop/10 text-crop';
      case 'fungicide':
        return 'bg-nutrient/10 text-nutrient';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center bg-gradient-to-r from-primary to-crop bg-clip-text text-transparent">
        Top 3 Crop Recommendations
      </h2>
      
      <div className="grid gap-6">
        {recommendations.map((crop, index) => (
          <Card key={crop.name} className="bg-gradient-to-br from-background to-secondary/50 shadow-lg border-l-4 border-l-primary">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-full">
                    <Wheat className="h-6 w-6 text-primary" />
                  </div>
                  #{index + 1} {crop.name}
                </CardTitle>
                <Badge variant="secondary" className="bg-crop/10 text-crop font-semibold">
                  {crop.suitability}% Suitable
                </Badge>
              </div>
              <p className="text-muted-foreground">{crop.reason}</p>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Fertilizers Section */}
              <div>
                <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                  <Sprout className="h-5 w-5 text-crop" />
                  Recommended Fertilizers
                </h4>
                <div className="grid gap-3">
                  {crop.fertilizers.map((fertilizer, idx) => (
                    <div key={idx} className="p-4 bg-background/60 rounded-lg border border-border/50">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-medium text-foreground">{fertilizer.name}</h5>
                        <Badge variant="outline" className="border-crop text-crop">
                          {fertilizer.npk}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{fertilizer.purpose}</p>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Pesticides Section */}
              <div>
                <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-nutrient" />
                  Recommended Protection
                </h4>
                <div className="grid gap-3">
                  {crop.pesticides.map((pesticide, idx) => (
                    <div key={idx} className="p-4 bg-background/60 rounded-lg border border-border/50">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-medium text-foreground flex items-center gap-2">
                          <span>{getPesticideIcon(pesticide.type)}</span>
                          {pesticide.name}
                        </h5>
                        <Badge className={getPesticideColor(pesticide.type)}>
                          {pesticide.type}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{pesticide.purpose}</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};