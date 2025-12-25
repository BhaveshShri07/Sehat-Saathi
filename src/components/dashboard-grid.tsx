'use client';

import React from 'react';
import FamilyCallCard from './dashboard/family-call-card';
import EmergencyCallCard from './dashboard/emergency-call-card';
import MedicineReminderCard from './dashboard/medicine-reminder-card';
import DoctorScheduleCard from './dashboard/doctor-schedule-card';
import WeatherCard from './dashboard/weather-card';
import NewsFeedCard from './dashboard/news-feed-card';

interface DashboardGridProps {
  onStartCallFamilyFlow: () => void;
}

const DashboardGrid: React.FC<DashboardGridProps> = ({ onStartCallFamilyFlow }) => {
  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <FamilyCallCard onStartCallFamilyFlow={onStartCallFamilyFlow} />
        <EmergencyCallCard />
        <MedicineReminderCard />
        <DoctorScheduleCard />
        <WeatherCard />
        <NewsFeedCard />
      </div>
    </div>
  );
};

export default DashboardGrid;
