import { Calendar, Pill, Stethoscope, Sun, Newspaper, Thermometer } from 'lucide-react';

export const userProfile = {
  name: 'Anand Sharma',
  emergencyNumber: '102',
  guardianNumber: '9876543210',
};

export const appointments = [
  { doctor: 'Dr. Verma', time: 'Tomorrow, 10:00 AM', specialty: 'Cardiologist' },
  { doctor: 'Dr. Gupta', time: 'July 25, 2:30 PM', specialty: 'Dentist' },
];

export const medicineRemindersData = [
  { name: 'Metformin', time: '8:00 AM & 8:00 PM' },
  { name: 'Aspirin', time: '9:00 AM daily' },
];

export const upcomingEvents = [
  { icon: Stethoscope, text: 'Cardiologist visit', time: 'Tomorrow, 10 AM' },
  { icon: Pill, text: 'Take Metformin', time: 'Today, 8 PM' },
  { icon: Calendar, text: 'Follow-up checkup', time: 'In 3 days' },
];

export const weatherData = {
  city: 'New Delhi',
  temperature: 34,
  condition: 'Sunny',
  icon: Sun,
};

export const newsFeedData = [
  { title: 'New study on benefits of walking for seniors', source: 'Healthline' },
  { title: 'Monsoon health tips: How to stay safe', source: 'Times of India' },
  { title: 'Yoga for mental peace: Simple asanas to try', source: 'Wellness Today' },
];
