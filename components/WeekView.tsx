/**
 * WeekView Component
 *
 * Displays appointments for a week (Monday - Sunday) in a grid format.
 *
 * TODO for candidates:
 * 1. Generate a 7-day grid (Monday through Sunday)
 * 2. Generate time slots for each day
 * 3. Position appointments in the correct day and time
 * 4. Make it responsive (may need horizontal scroll on mobile)
 * 5. Color-code appointments by type
 * 6. Handle overlapping appointments
 */

'use client';

import type { Appointment, Doctor } from '@/types';
import { addDays, format, isSameDay } from 'date-fns';
import { getPatientById } from '@/data/mockData';
import { AppointmentCard } from './AppointmentCard';



interface WeekViewProps {
  appointments: Appointment[];
  doctor: Doctor | undefined;
  weekStartDate: Date; // Should be a Monday
}

/**
 * WeekView Component
 *
 * Renders a weekly calendar grid with appointments.
 *
 * TODO: Implement this component
 *
 * Architecture suggestions:
 * 1. Generate an array of 7 dates (Mon-Sun) from weekStartDate
 * 2. Generate time slots (same as DayView: 8 AM - 6 PM)
 * 3. Create a grid: rows = time slots, columns = days
 * 4. Position appointments in the correct cell (day + time)
 *
 * Consider:
 * - How to make the grid scrollable horizontally on mobile?
 * - How to show day names and dates in headers?
 * - How to handle appointments that span multiple hours?
 * - Should you reuse logic from DayView?
 */
export function WeekView({ appointments, doctor, weekStartDate }: WeekViewProps) {
  /**
   * TODO: Generate array of 7 dates (Monday through Sunday)
   *
   * Starting from weekStartDate, create an array of the next 7 days
   */
  console.log("appointments",appointments)
  function getWeekDays(): Date[] {
    // TODO: Implement week days generation
    // Example:
    // return [
    //   new Date(weekStartDate), // Monday
    //   addDays(weekStartDate, 1), // Tuesday
    //   ...
    //   addDays(weekStartDate, 6), // Sunday
    // ];
    return Array.from({ length: 7 }, (_, i) => addDays(weekStartDate, i));

  }

  /**
   * TODO: Generate time slots (same as DayView)
   */
  function generateTimeSlots() {
    // TODO: Implement (can be same as DayView)
    const slots = [];
  const startHour = 8;
  const endHour = 18;
  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute of [0, 30]) {
      slots.push({
        label: `${hour.toString().padStart(2, '0')}:${minute === 0 ? '00' : '30'}`,
        start: new Date(2025, 0, 1, hour, minute),
      });
    }
  }
  return slots;
}

  /**
   * TODO: Get appointments for a specific day
   */
  function getAppointmentsForDay(date: Date): Appointment[] {
    // TODO: Filter appointments that fall on this specific day
    return appointments.filter(apt => isSameDay(new Date(apt.startTime), date));
  }

  /**
   * TODO: Get appointments for a specific day and time slot
   */
 function getAppointmentsForDayAndSlot(date: Date, slotStart: Date): Appointment[] {
  // Create slot boundaries *for this specific day*
  const daySlotStart = new Date(date);
  daySlotStart.setHours(slotStart.getHours(), slotStart.getMinutes(), 0, 0);

  const daySlotEnd = new Date(daySlotStart);
  daySlotEnd.setMinutes(daySlotStart.getMinutes() + 30);

  return appointments.filter(apt => {
    const start = new Date(apt.startTime);
    const end = new Date(apt.endTime);

    return (
      isSameDay(start, date) &&
      ((start >= daySlotStart && start < daySlotEnd) ||
        (end > daySlotStart && end <= daySlotEnd) ||
        (start <= daySlotStart && end >= daySlotEnd))
    );
  });
}

  const weekDays = getWeekDays();
  const timeSlots = generateTimeSlots();
  return (
    <div className="week-view">
      {/* Week header */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          {/* TODO: Format week range (e.g., "Oct 14 - Oct 20, 2024") */}
          Week View
        </h3>
        {doctor && (
          <p className="text-sm text-gray-600">
            Dr. {doctor.name} - {doctor.specialty}
          </p>
        )}
      </div>

      {/* Week grid - may need horizontal scroll on mobile */}
      <div className="border border-gray-200 rounded-lg overflow-x-auto">
        {/* TODO: Implement the week grid */}
        <div className="text-center text-gray-500">
          {/* Placeholder to show appointments exist */}
          {/* Empty state */}
            {appointments.length === 0 && (
              <div className="mt-4 text-center text-gray-500 text-sm">
                No appointments scheduled for this week
              </div>
            )}
          {appointments.length > 0 && (
            <div className="mt-4">
              <p className="text-sm font-medium">
                {appointments.length} appointment(s) for this week
              </p>
            </div>
          )}
        </div>

        {/* TODO: Replace above with actual grid implementation */}

       <div className="overflow-x-auto border border-gray-200 rounded-lg">
  <table className="min-w-full border-collapse table-auto">
    <thead>
      <tr>
        <th className="w-20 p-2 text-xs bg-gray-50 border-r text-gray-700">Time</th>
        {weekDays.map((day, index) => (
          <th key={index} className="p-2 text-xs bg-gray-50 border-l text-gray-700">
            <div className="font-semibold">{format(day, 'EEE')}</div>
            <div className="text-gray-500">{format(day, 'MMM d')}</div>
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
  {timeSlots.map((slot, i) => (
    <tr key={i} className="border-t">
      <td className="p-2 text-xs text-gray-600 border-r bg-gray-50">{slot.label}</td>
      {weekDays.map((day, j) => (
        <td key={j} className="p-1 border-l align-top relative h-[80px] overflow-visible">
        {getAppointmentsForDayAndSlot(day, slot.start).map(apt => (
  <AppointmentCard key={apt.id} appointment={apt} />
))}
        </td>
      ))}
    </tr>
  ))}
</tbody>
  </table>
</div>
      </div>
    </div>
  );
}

/**
 * TODO: Consider reusing the AppointmentCard component from DayView
 *
 * You might want to add a "compact" prop to make it smaller for week view
 */
