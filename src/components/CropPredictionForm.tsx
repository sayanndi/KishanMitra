import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Leaf, MapPin, Calendar } from 'lucide-react';

interface FormData {
  nitrogen: string;
  phosphorus: string;
  potassium: string;
  pH: string;
  city: string;
  month: string;
}

interface CropPredictionFormProps {
  onSubmit: (data: FormData) => void;
  isLoading: boolean;
}

export const CropPredictionForm = ({ onSubmit, isLoading }: CropPredictionFormProps) => {
  const [formData, setFormData] = useState<FormData>({
    nitrogen: '',
    phosphorus: '',
    potassium: '',
    pH: '',
    city: '',
    month: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const updateField = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <Card className="w-full max-w-2xl mx-auto bg-gradient-to-br from-background to-secondary shadow-lg">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <Leaf className="h-12 w-12 text-primary" />
        </div>
        <CardTitle className="text-2xl bg-gradient-to-r from-primary to-crop bg-clip-text text-transparent">
          Crop Prediction & Recommendation
        </CardTitle>
        <CardDescription className="text-base">
          Enter your soil nutrients and location for personalized crop recommendations
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Soil Nutrients Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <div className="w-2 h-2 bg-nutrient rounded-full"></div>
              Soil Nutrients (mg/kg)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nitrogen">Nitrogen (N)</Label>
                <Input
                  id="nitrogen"
                  type="number"
                  placeholder="e.g. 40"
                  value={formData.nitrogen}
                  onChange={(e) => updateField('nitrogen', e.target.value)}
                  className="focus:ring-nutrient"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phosphorus">Phosphorus (P)</Label>
                <Input
                  id="phosphorus"
                  type="number"
                  placeholder="e.g. 20"
                  value={formData.phosphorus}
                  onChange={(e) => updateField('phosphorus', e.target.value)}
                  className="focus:ring-nutrient"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="potassium">Potassium (K)</Label>
                <Input
                  id="potassium"
                  type="number"
                  placeholder="e.g. 30"
                  value={formData.potassium}
                  onChange={(e) => updateField('potassium', e.target.value)}
                  className="focus:ring-nutrient"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pH">Soil pH</Label>
                <Input
                  id="pH"
                  type="number"
                  step="0.1"
                  placeholder="e.g. 6.5"
                  value={formData.pH}
                  onChange={(e) => updateField('pH', e.target.value)}
                  className="focus:ring-soil"
                  required
                />
              </div>
            </div>
          </div>

          {/* Location & Timing Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <div className="w-2 h-2 bg-water rounded-full"></div>
              Location & Timing
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city" className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  City Name
                </Label>
                <Input
                  id="city"
                  type="text"
                  placeholder="e.g. Mumbai"
                  value={formData.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  className="focus:ring-water"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="month" className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Month
                </Label>
                <Select value={formData.month} onValueChange={(value) => updateField('month', value)}>
                  <SelectTrigger className="focus:ring-water">
                    <SelectValue placeholder="Select month" />
                  </SelectTrigger>
                  <SelectContent>
                    {months.map((month) => (
                      <SelectItem key={month} value={month}>
                        {month}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-primary to-crop hover:from-primary/90 hover:to-crop/90 text-primary-foreground font-semibold py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
            disabled={isLoading}
          >
            {isLoading ? 'Analyzing Conditions...' : 'Get Crop Recommendations'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};