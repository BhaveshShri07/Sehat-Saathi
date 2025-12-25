import { Stethoscope } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { appointments } from '@/lib/data';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const DoctorScheduleCard = () => {
  const image = PlaceHolderImages.find(img => img.id === 'doctor');

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="font-headline">Doctor Schedule (डॉक्टर शेड्यूल)</span>
          <Stethoscope className="w-6 h-6 text-muted-foreground" />
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between">
        <div className="space-y-3 mb-4">
          {appointments.map((appt, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <div>
                <p className="font-semibold text-foreground">{appt.doctor}</p>
                <p className="text-muted-foreground text-xs">{appt.specialty}</p>
              </div>
              <p className="text-primary-foreground bg-primary/80 px-2 py-1 rounded-md text-xs">{appt.time}</p>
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

export default DoctorScheduleCard;
