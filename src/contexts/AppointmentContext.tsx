import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'noShow';

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorImage: string;
  doctorSpecialty: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  date: string;
  time: string;
  reason: string;
  notes?: string;
  status: AppointmentStatus;
  clinic: string;
  location: string;
  fees: number;
  createdAt: string;
}

interface AppointmentContextType {
  appointments: Appointment[];
  addAppointment: (appointment: Omit<Appointment, 'id' | 'createdAt' | 'status'>) => void;
  cancelAppointment: (id: string) => void;
  rescheduleAppointment: (id: string, newDate: string, newTime: string) => void;
  getUpcomingAppointments: () => Appointment[];
  getPastAppointments: () => Appointment[];
  getAppointmentById: (id: string) => Appointment | undefined;
}

const AppointmentContext = createContext<AppointmentContextType | undefined>(undefined);

// Sample appointments for demo
const sampleAppointments: Appointment[] = [
  {
    id: 'apt-001',
    doctorId: '4',
    doctorName: 'Darren Elder',
    doctorImage: '/images/doctors/doctor-senior.jpg',
    doctorSpecialty: 'Cardiologist',
    patientName: 'John Doe',
    patientPhone: '+1 555 123 4567',
    patientEmail: 'john@example.com',
    date: '2026-02-25',
    time: '10:00 AM',
    reason: 'Regular checkup',
    notes: 'First visit',
    status: 'confirmed',
    clinic: 'The Family Dentistry Clinic',
    location: 'New York',
    fees: 150,
    createdAt: '2026-02-20T10:00:00Z',
  },
  {
    id: 'apt-002',
    doctorId: '5',
    doctorName: 'Dr Olga Barlow',
    doctorImage: '/images/doctors/doctor-female-2.jpg',
    doctorSpecialty: 'Cardiologist',
    patientName: 'John Doe',
    patientPhone: '+1 555 123 4567',
    patientEmail: 'john@example.com',
    date: '2026-02-28',
    time: '2:30 PM',
    reason: 'Heart consultation',
    status: 'pending',
    clinic: 'Healing Hands Clinic',
    location: 'Boston',
    fees: 150,
    createdAt: '2026-02-21T14:00:00Z',
  },
  {
    id: 'apt-003',
    doctorId: '3',
    doctorName: 'Dr Ruby Perrin',
    doctorImage: '/images/doctors/doctor-female-1.jpg',
    doctorSpecialty: 'Dentist',
    patientName: 'John Doe',
    patientPhone: '+1 555 123 4567',
    patientEmail: 'john@example.com',
    date: '2026-02-15',
    time: '11:00 AM',
    reason: 'Dental cleaning',
    status: 'completed',
    clinic: 'The Family Dentistry Clinic',
    location: 'Chicago',
    fees: 200,
    createdAt: '2026-02-10T09:00:00Z',
  },
];

export function AppointmentProvider({ children }: { children: ReactNode }) {
  const [appointments, setAppointments] = useState<Appointment[]>(sampleAppointments);

  const addAppointment = useCallback((appointmentData: Omit<Appointment, 'id' | 'createdAt' | 'status'>) => {
    const newAppointment: Appointment = {
      ...appointmentData,
      id: `apt-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setAppointments((prev) => [newAppointment, ...prev]);
  }, []);

  const cancelAppointment = useCallback((id: string) => {
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === id ? { ...apt, status: 'cancelled' } : apt
      )
    );
  }, []);

  const rescheduleAppointment = useCallback((id: string, newDate: string, newTime: string) => {
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === id ? { ...apt, date: newDate, time: newTime, status: 'pending' } : apt
      )
    );
  }, []);

  const getUpcomingAppointments = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    return appointments.filter(
      (apt) => apt.date >= today && apt.status !== 'cancelled' && apt.status !== 'completed'
    );
  }, [appointments]);

  const getPastAppointments = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    return appointments.filter(
      (apt) => apt.date < today || apt.status === 'completed' || apt.status === 'cancelled'
    );
  }, [appointments]);

  const getAppointmentById = useCallback(
    (id: string) => appointments.find((apt) => apt.id === id),
    [appointments]
  );

  return (
    <AppointmentContext.Provider
      value={{
        appointments,
        addAppointment,
        cancelAppointment,
        rescheduleAppointment,
        getUpcomingAppointments,
        getPastAppointments,
        getAppointmentById,
      }}
    >
      {children}
    </AppointmentContext.Provider>
  );
}

export function useAppointments() {
  const context = useContext(AppointmentContext);
  if (context === undefined) {
    throw new Error('useAppointments must be used within an AppointmentProvider');
  }
  return context;
}
