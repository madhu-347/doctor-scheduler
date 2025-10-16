/**
 * ScheduleView Component
 *
 * Main component that orchestrates the schedule display.
 * This component should compose smaller components together.
 *
 * TODO for candidates:
 * 1. Create the component structure (header, controls, calendar)
 * 2. Compose DoctorSelector, DayView, WeekView together
 * 3. Handle view switching (day vs week)
 * 4. Manage state or use the useAppointments hook
 * 5. Think about component composition and reusability
 */

'use client';

import { useState,useMemo , useEffect} from 'react';
import type { CalendarView } from '@/types';
import { useAppointments } from '@/hooks/useAppointments';
// TODO: Import your components
import { DoctorSelector } from './DoctorSelector';
import { DayView } from './DayView';
import { WeekView } from './WeekView';
import { addDays } from 'date-fns';


interface ScheduleViewProps {
  selectedDoctorId: string;
  selectedDate: Date;
  view: CalendarView;
  onDoctorChange: (doctorId: string) => void;
  onDateChange: (date: Date) => void;
  onViewChange: (view: CalendarView) => void;
}

/**
 * ScheduleView Component
 *
 * This is the main container component for the schedule interface.
 *
 * TODO: Implement this component
 *
 * Consider:
 * - How to structure the layout (header, controls, calendar)
 * - How to compose smaller components
 * - How to pass data down to child components
 * - How to handle user interactions (view switching, date changes)
 */
export function ScheduleView({
  selectedDoctorId,
  selectedDate,
  view,
  onDoctorChange,
  onDateChange,
  onViewChange,
}: ScheduleViewProps) {
 const { startDate, endDate } = useMemo(() => {
  if (view === "week") {
    const start = getWeekStart(selectedDate);
    const end = addDays(start, 6);
    return { startDate: start, endDate: end };
  }
  return { startDate: undefined, endDate: undefined };
}, [view, selectedDate]);
const [localDateString, setLocalDateString] = useState('');

useEffect(() => {
  setLocalDateString(selectedDate.toISOString().split('T')[0]);
}, [selectedDate]);
const { appointments, doctor, loading, error } = useAppointments({
  doctorId: selectedDoctorId,
  date: selectedDate,
  startDate,
  endDate,
});
  return (
    <div className="bg-white rounded-lg shadow-lg">
      {/* TODO: Implement the component structure */}

      {/* Header with doctor info and controls */}
      <div className="border-b border-gray-200 p-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Doctor Schedule</h2>
          </div>

          <div className="flex gap-4">
            {/* TODO: Add DoctorSelector component */}
            <div className="text-sm text-gray-500"> 
              <DoctorSelector
                  selectedDoctorId={selectedDoctorId}
                  onDoctorChange={onDoctorChange}
              /> </div>

            {/* TODO: Add date picker */}
            <div className="flex items-center border border-gray-300 rounded-lg px-2 py-1.5 bg-white focus-within:ring-2 focus-within:ring-blue-400 transition-all duration-200">
              <input
                type="date"
                value={localDateString}
                onChange={(e) => onDateChange(new Date(e.target.value))}
                className="text-sm text-gray-700 w-full bg-transparent outline-none cursor-pointer text-center"
              />
            </div>


            {/* TODO: Add view toggle buttons (Day/Week) */}
            <div className="flex gap-2 bg-gray-50 p-1 rounded-lg shadow-inner transition-all duration-300">

        <button
          onClick={() => onViewChange('day')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 transform 
            ${view === 'day'
              ? 'bg-blue-600 text-white shadow-md scale-105'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
            }`}
        >
          Day
        </button>
        <button
          onClick={() => onViewChange('week')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 transform 
            ${view === 'week'
              ? 'bg-blue-600 text-white shadow-md scale-105'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
            }`}
        >
          Week
        </button>
      </div>

                </div>
              </div>
            </div>
      <div className="p-6">
        {/* TODO: Uncomment when components are ready */}
        {view === 'day' ? (
          <DayView
            appointments={appointments}
            doctor={doctor}
            date={selectedDate}
          />
        ) : (
          <WeekView
            appointments={appointments}
            doctor={doctor}
            weekStartDate={startDate || getWeekStart(selectedDate)}
          />
        )}
      </div>
    </div>
  );
}

  export function getWeekStart(date: Date): Date {
  const copied = new Date(date);
  const day = copied.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const diff = copied.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
  return new Date(copied.setDate(diff)); // Returns Monday
}
