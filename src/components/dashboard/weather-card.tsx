import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { weatherData } from '@/lib/data';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CloudSun } from 'lucide-react';

const WeatherCard = () => {
  const image = PlaceHolderImages.find(img => img.id === 'weather');
  const WeatherIcon = weatherData.icon;

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="font-headline">Weather (मौसम)</span>
          <CloudSun className="w-6 h-6 text-muted-foreground" />
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between">
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
                <WeatherIcon className="w-12 h-12 text-amber-500" />
                <div>
                    <p className="text-3xl font-bold text-foreground">{weatherData.temperature}°C</p>
                    <p className="text-muted-foreground">{weatherData.condition}</p>
                </div>
            </div>
            <p className="text-muted-foreground font-medium">{weatherData.city}</p>
        </div>
        
        {image && (
          <div className="relative aspect-video w-full rounded-md overflow-hidden mt-auto">
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              style={{ objectFit: 'cover' }}
              data-ai-hint={image.imageHint}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default WeatherCard;
