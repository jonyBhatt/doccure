import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Star,
  MapPin,
  Users,
  MessageSquare,
  CheckCircle,
  Heart,
  ChevronDown,
  ChevronUp,
  Calendar,
  Stethoscope,
  LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { doctors } from '@/lib/data';
import { useAuth } from '@/contexts/AuthContext';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';

export function DoctorProfilePage() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated, logout } = useAuth();
  const [expandedService, setExpandedService] = useState<string | null>(null);

  // Find doctor by ID or use the first one as default
  const doctor = doctors.find((d) => d.id === id) || doctors[3];

  // Get translated name and specialty
  const displayName = doctor.nameKey ? t(doctor.nameKey) : doctor.name;
  const displaySpecialty = doctor.specialtyKey ? t(doctor.specialtyKey) : doctor.specialty;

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
                  <LogOut className="h-4 w-4 mr-2" />
                  {t('nav.logout')}
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm">
            <Link to="/" className="text-gray-600 hover:text-primary">{t('nav.home')}</Link>
            <span className="mx-2 text-gray-400">/</span>
            <Link to="/search-doctors" className="text-gray-600 hover:text-primary">{t('nav.doctors')}</Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-primary">{displayName}</span>
          </nav>
        </div>
      </div>

      {/* Page Title */}
      <div className="bg-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-gray-900"
          >
            {displayName}
          </motion.h1>
        </div>
      </div>

      {/* Main Content */}
      <main className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Doctor Header Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-8"
          >
            <div className="flex flex-col md:flex-row gap-8">
              {/* Doctor Image */}
              <div className="flex-shrink-0">
                <img
                  src={doctor.image}
                  alt={displayName}
                  className="w-40 h-40 md:w-48 md:h-48 object-cover rounded-2xl"
                />
              </div>

              {/* Doctor Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {displayName}
                      {doctor.isAvailableToday && (
                        <CheckCircle className="inline-block ml-2 h-5 w-5 text-accent" />
                      )}
                    </h2>
                    <p className="text-primary font-medium">{displaySpecialty}</p>
                    <div className="flex items-center gap-1 mt-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(doctor.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button variant="outline" className="border-primary text-primary">
                      <Heart className="h-4 w-4 mr-2" />
                      {t('doctors.addToFavourites')}
                    </Button>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
                  <div className="text-center p-4 bg-gray-50 rounded-xl">
                    <Users className="h-5 w-5 mx-auto mb-2 text-primary" />
                    <p className="text-2xl font-bold text-gray-900">23</p>
                    <p className="text-sm text-gray-600">{t('doctors.patientsTreated')}</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-xl">
                    <Star className="h-5 w-5 mx-auto mb-2 text-primary" />
                    <p className="text-2xl font-bold text-gray-900">{doctor.votes}</p>
                    <p className="text-sm text-gray-600">{t('doctors.votes')}</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-xl">
                    <MessageSquare className="h-5 w-5 mx-auto mb-2 text-primary" />
                    <p className="text-2xl font-bold text-gray-900">3</p>
                    <p className="text-sm text-gray-600">{t('doctors.feedback')}</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-xl">
                    <MapPin className="h-5 w-5 mx-auto mb-2 text-primary" />
                    <p className="text-sm font-medium text-gray-900">{doctor.location}</p>
                    <p className="text-sm text-gray-600">{t('doctors.location')}</p>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="grid md:grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-200">
                  <div>
                    <p className="text-sm text-gray-500">{t('doctors.clinic')}</p>
                    <p className="font-medium text-gray-900">{doctor.clinic}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{t('doctors.location')}</p>
                    <p className="font-medium text-gray-900">{doctor.location}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{t('doctors.consultationFees')}</p>
                    <p className="font-medium text-gray-900">${doctor.fees.toFixed(2)}</p>
                  </div>
                  {doctor.isAvailableToday && (
                    <div>
                      <p className="text-sm text-gray-500">{t('doctors.availability')}</p>
                      <p className="font-medium text-accent">{t('doctors.availableToday')}</p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-4 mt-6">
                  <Button variant="outline" className="border-primary text-primary">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    {t('doctors.addFeedback')}
                  </Button>
                  <Link to={`/book-appointment/${doctor.id}`}>
                    <Button className="bg-primary hover:bg-primary-dark">
                      <Calendar className="h-4 w-4 mr-2" />
                      {t('doctors.bookAppointment')}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="w-full justify-start bg-white rounded-t-2xl p-0 border-b border-gray-200">
                <TabsTrigger
                  value="overview"
                  className="rounded-none px-8 py-4 data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
                >
                  {t('doctors.about')}
                </TabsTrigger>
                <TabsTrigger
                  value="gallery"
                  className="rounded-none px-8 py-4 data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
                >
                  {t('doctors.gallery')}
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  className="rounded-none px-8 py-4 data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
                >
                  {t('doctors.reviews')}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-0">
                <div className="bg-white rounded-b-2xl shadow-sm p-6 md:p-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    {t('doctors.about')} &quot;{displayName}&quot;
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-8">
                    {doctor.about}
                  </p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('doctors.services')}</h3>
                  <div className="space-y-3">
                    {doctor.services?.map((service) => (
                      <div
                        key={service}
                        className="border border-gray-200 rounded-xl overflow-hidden"
                      >
                        <button
                          onClick={() =>
                            setExpandedService(expandedService === service ? null : service)
                          }
                          className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                        >
                          <span className="font-medium text-gray-900">{service}</span>
                          {expandedService === service ? (
                            <ChevronUp className="h-5 w-5 text-gray-400" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-gray-400" />
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="gallery" className="mt-0">
                <div className="bg-white rounded-b-2xl shadow-sm p-6 md:p-8">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
                        <img
                          src={doctor.image}
                          alt={`Gallery ${i}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="mt-0">
                <div className="bg-white rounded-b-2xl shadow-sm p-6 md:p-8">
                  <div className="text-center py-12">
                    <MessageSquare className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-500">No reviews yet. Be the first to review!</p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 py-8 border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-600">
            {t('footer.copyright')}
          </p>
        </div>
      </footer>
    </div>
  );
}
