import { APPOINTMENT_TYPE_CONFIG } from '@/types';
import { getPatientById } from '@/data/mockData';
import { Appointment } from '@/types';
 export function AppointmentCard({ appointment }: { appointment: Appointment }) {
  const typeConfig = APPOINTMENT_TYPE_CONFIG[appointment.type] || {
    color: "#ccc",
  };
  const patient = getPatientById(appointment.patientId);


 return(
    <div
  className={`absolute left-1 right-1 p-2 rounded-md text-xs font-medium text-white 
        shadow-md border border-white/30 transition-transform duration-200`}
  style={{
    backgroundColor: typeConfig.color,
    
  }}
>

      <p className="font-semibold">{patient?.name || 'Unknown Patient'}</p>
      <p>{appointment.type}</p>
      <p>
        {new Date(appointment.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -{' '}
        {new Date(appointment.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </p>
    </div>
  );
}