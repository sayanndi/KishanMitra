import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cloud, Droplets, Thermometer, Wind } from 'lucide-react';

interface WeatherData {
  temperature: number;
  humidity: number;
  rainfall: number;
  city: string;
  month: string;
}

interface WeatherDisplayProps {
  weather: WeatherData;
}

export const WeatherDisplay = ({ weather }: WeatherDisplayProps) => {
  return (
    <Card className="bg-gradient-to-br from-accent to-water/20 border-water/20 shadow-md">
      <CardHeader>
        <CardTitle className="text-xl text-water flex items-center gap-2">
          <Cloud className="h-6 w-6" />
          Weather Conditions - {weather.city}
        </CardTitle>
        <p className="text-sm text-muted-foreground">Data for {weather.month}</p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-3 p-4 bg-background/60 rounded-lg">
            <div className="p-2 bg-destructive/10 rounded-full">
              <Thermometer className="h-5 w-5 text-destructive" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Temperature</p>
              <p className="text-2xl font-bold text-foreground">{weather.temperature}°C</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-4 bg-background/60 rounded-lg">
            <div className="p-2 bg-water/10 rounded-full">
              <Droplets className="h-5 w-5 text-water" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Humidity</p>
              <p className="text-2xl font-bold text-foreground">{weather.humidity}%</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-4 bg-background/60 rounded-lg">
            <div className="p-2 bg-accent/30 rounded-full">
              <Wind className="h-5 w-5 text-water" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Rainfall</p>
              <p className="text-2xl font-bold text-foreground">{weather.rainfall}mm</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};