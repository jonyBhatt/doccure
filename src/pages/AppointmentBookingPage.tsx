import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Calendar, Clock, ChevronLeft, CheckCircle, User, Phone, Mail, FileText, StickyNote, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { format } from '@/lib/utils';
import { doctors } from '@/lib/data';
import { useAppointments } from '@/contexts/AppointmentContext';
import { useAuth } from '@/contexts/AuthContext';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';

const timeSlots = {
  morning: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'],
  afternoon: ['12:00 PM', '12:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM'],
  evening: ['04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM'],
};

export function AppointmentBookingPage() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addAppointment } = useAppointments();
  const { isAuthenticated, logout } = useAuth();
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    reason: '',
    notes: '',
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const doctor = doctors.find((d) => d.id === id);

  if (!doctor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">{t('common.error')}</p>
          <Link to="/search-doctors">
            <Button className="mt-4">{t('searchDoctors.title')}</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Get translated name and specialty
  const displayName = doctor.nameKey ? t(doctor.nameKey) : doctor.name;
  const displaySpecialty = doctor.specialtyKey ? t(doctor.specialtyKey) : doctor.specialty;

  const handleNext = () => {
    if (step === 1 && selectedDate && selectedTime) {
      setStep(2);
    } else if (step === 2 && formData.name && formData.phone && formData.email) {
      // Submit appointment
      addAppointment({
        doctorId: doctor.id,
        doctorName: displayName,
        doctorImage: doctor.image,
        doctorSpecialty: displaySpecialty,
        patientName: formData.name,
        patientPhone: formData.phone,
        patientEmail: formData.email,
        date: selectedDate ? format(selectedDate, 'yyyy-MM-dd') : '',
        time: selectedTime,
        reason: formData.reason,
        notes: formData.notes,
        clinic: doctor.clinic,
        location: doctor.location,
        fees: doctor.fees,
      });
      setIsSuccess(true);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigate(`/doctor/${id}`);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-[72px]">
              <Link to="/" className="flex items-center gap-2">
                <span className="text-2xl font-bold text-primary">{t('app.name')}</span>
              </Link>
              <LanguageSwitcher />
            </div>
          </div>
        </header>

        <main className="py-12">
          <div className="max-w-md mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-lg p-8 text-center"
            >
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-green-500" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('appointment.success')}</h2>
              <p className="text-gray-600 mb-6">{t('appointment.successMessage')}</p>
              <div className="space-y-3">
                <Link to="/dashboard">
                  <Button className="w-full bg-primary hover:bg-primary-dark">
                    {t('appointment.viewAppointments')}
                  </Button>
                </Link>
                <Link to={`/doctor/${id}`}>
                  <Button variant="outline" className="w-full">
                    {t('appointment.backToDoctor')}
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            <Link to="/" className="flex items-center gap-2">
              <Stethoscope className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-primary">{t('app.name')}</span>
            </Link>
            <div className="flex items-center gap-4">
              <LanguageSwitcher />
              {isAuthenticated && (
                <Button variant="ghost" size="sm" onClick={logout} className="text-red-600">
                  {t('nav.logout')}
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-gray-600 hover:text-primary mb-6"
          >
            <ChevronLeft className="h-5 w-5" />
            {t('common.back')}
          </button>

          {/* Doctor Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm p-6 mb-6"
          >
            <div className="flex items-center gap-4">
              <img
                src={doctor.image}
                alt={displayName}
                className="w-16 h-16 rounded-xl object-cover"
              />
              <div>
                <h2 className="text-lg font-semibold text-gray-900">{displayName}</h2>
                <p className="text-primary">{displaySpecialty}</p>
                <p className="text-sm text-gray-500">{doctor.clinic}</p>
              </div>
            </div>
          </motion.div>

          {/* Progress */}
          <div className="flex items-center gap-4 mb-6">
            <div className={`flex-1 h-2 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-gray-200'}`} />
            <div className={`flex-1 h-2 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-gray-200'}`} />
          </div>

          {/* Step 1: Select Date & Time */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-sm p-6"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                {t('appointment.selectDate')}
              </h3>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <CalendarComponent
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date()}
                    className="rounded-xl border"
                  />
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-4 flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    {t('appointment.selectTime')}
                  </h4>

                  {selectedDate && (
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-gray-500 mb-2">{t('appointment.morning')}</p>
                        <div className="flex flex-wrap gap-2">
                          {timeSlots.morning.map((time) => (
                            <button
                              key={time}
                              onClick={() => setSelectedTime(time)}
                              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                selectedTime === time
                                  ? 'bg-primary text-white'
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-sm text-gray-500 mb-2">{t('appointment.afternoon')}</p>
                        <div className="flex flex-wrap gap-2">
                          {timeSlots.afternoon.map((time) => (
                            <button
                              key={time}
                              onClick={() => setSelectedTime(time)}
                              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                selectedTime === time
                                  ? 'bg-primary text-white'
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-sm text-gray-500 mb-2">{t('appointment.evening')}</p>
                        <div className="flex flex-wrap gap-2">
                          {timeSlots.evening.map((time) => (
                            <button
                              key={time}
                              onClick={() => setSelectedTime(time)}
                              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                selectedTime === time
                                  ? 'bg-primary text-white'
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <Button
                  onClick={handleNext}
                  disabled={!selectedDate || !selectedTime}
                  className="bg-primary hover:bg-primary-dark"
                >
                  {t('common.next')}
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Patient Information */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-sm p-6"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                {t('appointment.patientInfo')}
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name">{t('appointment.name')} *</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="pl-10"
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="phone">{t('appointment.phone')} *</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="pl-10"
                      placeholder="+1 555 123 4567"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="email">{t('appointment.email')} *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="pl-10"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="reason">{t('appointment.reason')}</Label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="reason"
                      value={formData.reason}
                      onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                      className="pl-10"
                      placeholder="Regular checkup"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="notes">{t('appointment.notes')}</Label>
                  <div className="relative">
                    <StickyNote className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="pl-10 min-h-[100px]"
                      placeholder="Any additional information..."
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-between">
                <Button variant="outline" onClick={handleBack}>
                  {t('common.back')}
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={!formData.name || !formData.phone || !formData.email}
                  className="bg-primary hover:bg-primary-dark"
                >
                  {t('appointment.bookButton')}
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
