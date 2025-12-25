'use client';

import React, { useState } from 'react';
import { Pill, PlusCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { medicineRemindersData } from '@/lib/data';

type Reminder = { name: string; time: string };

const MedicineReminderCard = () => {
  const image = PlaceHolderImages.find(img => img.id === 'medicine');
  const [reminders, setReminders] = useState<Reminder[]>(medicineRemindersData);
  const [medicineName, setMedicineName] = useState('');
  const [medicineTime, setMedicineTime] = useState('');
  const { toast } = useToast();

  const handleSetReminder = () => {
    if (medicineName && medicineTime) {
      setReminders([...reminders, { name: medicineName, time: medicineTime }]);
      toast({
        title: "Reminder Set! (रिमाइंडर सेट)",
        description: `Reminder for ${medicineName} at ${medicineTime} is set.`,
      });
      setMedicineName('');
      setMedicineTime('');
    }
  };

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="font-headline">Medicine Reminder (दवा रिमाइंडर)</span>
          <Pill className="w-6 h-6 text-muted-foreground" />
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between">
        <div className="space-y-2 mb-4">
          {reminders.map((reminder, index) => (
            <div key={index} className="flex justify-between items-center text-sm p-2 bg-muted/50 rounded-md">
              <span className="font-medium text-muted-foreground">{reminder.name}</span>
              <span className="text-foreground">{reminder.time}</span>
            </div>
          ))}
        </div>

        {image && (
          <div className="relative aspect-video w-full rounded-md overflow-hidden mb-4 mt-auto">
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              style={{ objectFit: 'cover' }}
              data-ai-hint={image.imageHint}
            />
          </div>
        )}
        <Dialog>
          <DialogTrigger asChild>
            <Button className="w-full mt-auto" variant="secondary">
              <PlusCircle className="mr-2 h-4 w-4" /> Add Reminder (रिमाइंडर जोड़ें)
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Set new medicine reminder</DialogTitle>
              <DialogDescription>
                नया दवा रिमाइंडर सेट करने के लिए नीचे दी गई जानकारी भरें।
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="med-name" className="text-right">
                  Medicine (दवा)
                </Label>
                <Input id="med-name" value={medicineName} onChange={(e) => setMedicineName(e.target.value)} className="col-span-3" placeholder="e.g., Paracetamol" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="med-time" className="text-right">
                  Time (समय)
                </Label>
                <Input id="med-time" type="time" value={medicineTime} onChange={(e) => setMedicineTime(e.target.value)} className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" onClick={handleSetReminder}>Set Reminder (सेट करें)</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};

export default MedicineReminderCard;
