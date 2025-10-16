/**
 * Schedule Page
 *
 * Main page for the appointment scheduler.
 * This is where candidates will implement the calendar views.
 *
 * TODO for candidates:
 * 1. Import and use the ScheduleView component
 * 2. Set up state for selected doctor and date
 * 3. Handle view switching (day/week)
 */

'use client';

import { useState } from 'react';
import { MOCK_DOCTORS } from '@/data/mockData';
import type { CalendarView } from '@/types';

// TODO: Import your components here
import { DayView } from '@/components/DayView';
import { ScheduleView } from '@/components/ScheduleView';

export default function SchedulePage() {
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(MOCK_DOCTORS[0].id);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [view, setView] = useState<CalendarView>('day');

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
        {/* TODO: Replace this placeholder with your ScheduleView component */}
        <div className="bg-white rounded-lg shadow-lg">
          <div className="text-center text-gray-500">
            <div className="text-lg mb-4">
              <ScheduleView
                selectedDoctorId={selectedDoctorId}
                selectedDate={selectedDate}
                view={view}
                onDoctorChange={setSelectedDoctorId}
                onDateChange={setSelectedDate}
                onViewChange={setView}
              />
            </div>
          </div>
        </div>

        {/* TODO: Uncomment and use when ScheduleView is implemented */}
        
       
       
      </div>
    </main>
  );
}
