import { Newspaper } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { newsFeedData } from '@/lib/data';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '../ui/separator';

const NewsFeedCard = () => {
  const image = PlaceHolderImages.find(img => img.id === 'news');

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="font-headline">Health News (स्वास्थ्य समाचार)</span>
          <Newspaper className="w-6 h-6 text-muted-foreground" />
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between">
        <div className="space-y-3 mb-4">
          {newsFeedData.map((news, index) => (
            <div key={index}>
              <div className="text-sm">
                <a href="#" className="font-semibold text-foreground hover:underline cursor-pointer">{news.title}</a>
                <p className="text-xs text-muted-foreground">{news.source}</p>
              </div>
              {index < newsFeedData.length - 1 && <Separator className="mt-3" />}
            </div>
          ))}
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

export default NewsFeedCard;
