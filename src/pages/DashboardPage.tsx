import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  User,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronRight,
  Search,
  Stethoscope,
  LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppointments, type AppointmentStatus } from '@/contexts/AppointmentContext';
import { useAuth } from '@/contexts/AuthContext';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';

const statusConfig: Record<AppointmentStatus, { color: string; icon: typeof CheckCircle }> = {
  pending: { color: 'bg-yellow-100 text-yellow-700', icon: AlertCircle },
  confirmed: { color: 'bg-green-100 text-green-700', icon: CheckCircle },
  completed: { color: 'bg-blue-100 text-blue-700', icon: CheckCircle },
  cancelled: { color: 'bg-red-100 text-red-700', icon: XCircle },
  noShow: { color: 'bg-gray-100 text-gray-700', icon: AlertCircle },
};

function AppointmentCard({
  appointment,
  onCancel,
}: {
  appointment: ReturnType<typeof useAppointments>['appointments'][0];
  onCancel?: (id: string) => void;
}) {
  const { t } = useTranslation();
  const status = statusConfig[appointment.status];
  const StatusIcon = status.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow"
    >
      <div className="flex flex-col md:flex-row gap-6">
        {/* Doctor Image */}
        <div className="flex-shrink-0">
          <img
            src={appointment.doctorImage}
            alt={appointment.doctorName}
            className="w-20 h-20 rounded-xl object-cover"
          />
        </div>

        {/* Appointment Info */}
        <div className="flex-1">
          <div className="flex items-start justify-between flex-wrap gap-2">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{appointment.doctorName}</h3>
              <p className="text-primary">{appointment.doctorSpecialty}</p>
            </div>
            <Badge className={status.color}>
              <StatusIcon className="h-3 w-3 mr-1" />
              {t(`dashboard.status.${appointment.status}`)}
            </Badge>
          </div>

          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar className="h-4 w-4 text-primary" />
              <span>{appointment.date}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="h-4 w-4 text-primary" />
              <span>{appointment.time}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="h-4 w-4 text-primary" />
              <span>{appointment.location}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <User className="h-4 w-4 text-primary" />
              <span>{appointment.patientName}</span>
            </div>
          </div>

          {appointment.reason && (
            <p className="mt-3 text-sm text-gray-500">
              <span className="font-medium">{t('appointment.reason')}:</span> {appointment.reason}
            </p>
          )}
        </div>

        {/* Actions */}
        {(appointment.status === 'pending' || appointment.status === 'confirmed') && onCancel && (
          <div className="flex-shrink-0 flex items-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onCancel(appointment.id)}
              className="text-red-500 border-red-200 hover:bg-red-50"
            >
              {t('dashboard.cancel')}
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function DashboardPage() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const { getUpcomingAppointments, getPastAppointments, cancelAppointment } = useAppointments();
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingAppointments = getUpcomingAppointments();
  const pastAppointments = getPastAppointments();

  const handleCancel = (id: string) => {
    if (confirm(t('common.confirm'))) {
      cancelAppointment(id);
    }
  };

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
              <Button variant="ghost" size="sm" onClick={logout} className="text-red-600">
                <LogOut className="h-4 w-4 mr-2" />
                {t('nav.logout')}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm">
            <Link to="/" className="text-gray-600 hover:text-primary">
              {t('nav.home')}
            </Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-primary">{t('nav.dashboard')}</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-gray-900">
              {t('dashboard.welcome')}, {user?.name}
            </h1>
            <p className="text-gray-600 mt-2 capitalize">
              {user?.role} {t('nav.dashboard')}
            </p>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          >
            <Link to="/search-doctors">
              <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Search className="h-6 w-6 text-primary" />
                </div>
                <p className="text-sm font-medium text-gray-900">{t('searchDoctors.title')}</p>
              </div>
            </Link>
            <div className="bg-white rounded-xl p-4 shadow-sm text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle className="h-6 w-6 text-green-500" />
              </div>
              <p className="text-sm font-medium text-gray-900">
                {upcomingAppointments.filter((a) => a.status === 'confirmed').length} {t('dashboard.status.confirmed')}
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm text-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <AlertCircle className="h-6 w-6 text-yellow-500" />
              </div>
              <p className="text-sm font-medium text-gray-900">
                {upcomingAppointments.filter((a) => a.status === 'pending').length} {t('dashboard.status.pending')}
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Calendar className="h-6 w-6 text-blue-500" />
              </div>
              <p className="text-sm font-medium text-gray-900">
                {pastAppointments.filter((a) => a.status === 'completed').length} {t('dashboard.status.completed')}
              </p>
            </div>
          </motion.div>

          {/* Appointments Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="w-full justify-start mb-6">
                <TabsTrigger value="upcoming" className="flex-1 md:flex-none">
                  {t('dashboard.upcoming')} ({upcomingAppointments.length})
                </TabsTrigger>
                <TabsTrigger value="past" className="flex-1 md:flex-none">
                  {t('dashboard.past')} ({pastAppointments.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="upcoming" className="space-y-4">
                {upcomingAppointments.length === 0 ? (
                  <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
                    <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {t('dashboard.noAppointments')}
                    </h3>
                    <p className="text-gray-600 mb-4">{t('dashboard.bookFirst')}</p>
                    <Link to="/search-doctors">
                      <Button className="bg-primary hover:bg-primary-dark">
                        {t('searchDoctors.title')}
                        <ChevronRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                ) : (
                  upcomingAppointments.map((appointment) => (
                    <AppointmentCard
                      key={appointment.id}
                      appointment={appointment}
                      onCancel={handleCancel}
                    />
                  ))
                )}
              </TabsContent>

              <TabsContent value="past" className="space-y-4">
                {pastAppointments.length === 0 ? (
                  <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
                    <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {t('dashboard.noAppointments')}
                    </h3>
                  </div>
                ) : (
                  pastAppointments.map((appointment) => (
                    <AppointmentCard key={appointment.id} appointment={appointment} />
                  ))
                )}
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 py-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-600">{t('footer.copyright')}</p>
        </div>
      </footer>
    </div>
  );
}
