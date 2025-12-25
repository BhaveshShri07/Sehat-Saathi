'use client';

import { Megaphone, PhoneForwarded } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { userProfile } from '@/lib/data';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

const EmergencyCallCard = () => {
  const image = PlaceHolderImages.find(img => img.id === 'emergency');

  return (
    <Card className="flex flex-col bg-destructive/10 border-destructive">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-destructive">
          <span className="font-headline">Emergency (आपातकालीन)</span>
          <Megaphone className="w-6 h-6" />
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
        <div className="grid grid-cols-1 gap-2 mt-auto">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="w-full">
                  <PhoneForwarded className="mr-2 h-4 w-4" /> Call Ambulance (एम्बुलेंस)
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Call Ambulance? (एम्बुलेंस को कॉल करें?)</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will attempt to call the emergency number ({userProfile.emergencyNumber}). (यह आपातकालीन नंबर {userProfile.emergencyNumber} पर कॉल करेगा।)
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel (रद्द करें)</AlertDialogCancel>
                  <AlertDialogAction onClick={() => window.location.href = `tel:${userProfile.emergencyNumber}`}>
                    Confirm Call (कॉल करें)
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="w-full border-destructive text-destructive hover:bg-destructive/20 hover:text-destructive">
                  <PhoneForwarded className="mr-2 h-4 w-4" /> Call Guardian (अभिभावक)
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Call Guardian? (अभिभावक को कॉल करें?)</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will attempt to call your guardian at {userProfile.guardianNumber}. (यह आपके अभिभावक को {userProfile.guardianNumber} पर कॉल करेगा।)
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel (रद्द करें)</AlertDialogCancel>
                  <AlertDialogAction onClick={() => window.location.href = `tel:${userProfile.guardianNumber}`}>
                    Confirm Call (कॉल करें)
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
        </div>
      </CardContent>
    </Card>
  );
};

export default EmergencyCallCard;
