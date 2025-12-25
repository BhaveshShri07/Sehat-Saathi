'use client';

import { Phone } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface FamilyCallCardProps {
  onStartCallFamilyFlow: () => void;
}

const FamilyCallCard: React.FC<FamilyCallCardProps> = ({ onStartCallFamilyFlow }) => {
  const image = PlaceHolderImages.find(img => img.id === 'family-call');

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="font-headline">Call Family (परिवार को कॉल)</span>
          <Phone className="w-6 h-6 text-muted-foreground" />
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between">
        {image && (
          <div className="relative aspect-video w-full rounded-md overflow-hidden mb-4">
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              style={{ objectFit: 'cover' }}
              data-ai-hint={image.imageHint}
            />
          </div>
        )}
        <Button onClick={onStartCallFamilyFlow} className="w-full mt-auto" variant="secondary">
          <Phone className="mr-2 h-4 w-4" /> Start Call (कॉल शुरू करें)
        </Button>
      </CardContent>
    </Card>
  );
};

export default FamilyCallCard;
