import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Search, MapPin, Star, Calendar, DollarSign, CheckCircle, ChevronLeft, ChevronRight, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { doctors } from '@/lib/data';
import { useAuth } from '@/contexts/AuthContext';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';

export function SearchDoctorsPage() {
  const { t } = useTranslation();
  const { isAuthenticated, logout } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);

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
              {isAuthenticated ? (
                <div className="flex items-center gap-3">
                  <Link to="/dashboard">
                    <Button variant="ghost" size="sm">
                      {t('nav.dashboard')}
                    </Button>
                  </Link>
                  <Button variant="ghost" size="sm" onClick={logout} className="text-red-600">
                    {t('nav.logout')}
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Link to="/login">
                    <Button variant="outline" className="border-primary text-primary">
                      {t('nav.login')}
                    </Button>
                  </Link>
                  <Link to="/register">
                    <Button className="bg-dark hover:bg-dark-light text-white">
                      {t('nav.register')}
                    </Button>
                  </Link>
                </div>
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
            <span className="text-primary">{t('searchDoctors.title')}</span>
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
            {t('searchDoctors.title')}
          </motion.h1>
        </div>
      </div>

      {/* Main Content */}
      <main className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-1"
            >
              <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">{t('searchDoctors.filter.title')}</h3>

                <div className="space-y-4">
                  <div>
                    <Label className="text-sm text-gray-600">{t('searchDoctors.filter.searchPlaceholder')}</Label>
                    <div className="relative mt-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input className="pl-10" placeholder={t('searchDoctors.filter.searchPlaceholder')} />
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm text-gray-600">{t('searchDoctors.filter.location')}</Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder={t('searchDoctors.filter.location')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new-york">New York</SelectItem>
                        <SelectItem value="los-angeles">Los Angeles</SelectItem>
                        <SelectItem value="chicago">Chicago</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm text-gray-600">{t('searchDoctors.filter.gender')}</Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder={t('searchDoctors.filter.gender')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm text-gray-600">{t('searchDoctors.filter.specialist')}</Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder={t('searchDoctors.filter.specialist')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cardiologist">{t('specialtyNames.cardiologist')}</SelectItem>
                        <SelectItem value="dentist">{t('specialtyNames.dentist')}</SelectItem>
                        <SelectItem value="neurologist">{t('specialtyNames.neurology')}</SelectItem>
                        <SelectItem value="urologist">{t('specialtyNames.urology')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full bg-primary hover:bg-primary-dark">
                    {t('searchDoctors.filter.searchButton')}
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Doctor List */}
            <div className="lg:col-span-3">
              <div className="space-y-6">
                {doctors.map((doctor, index) => {
                  const displayName = doctor.nameKey ? t(doctor.nameKey) : doctor.name;
                  const displaySpecialty = doctor.specialtyKey ? t(doctor.specialtyKey) : doctor.specialty;
                  
                  return (
                    <motion.div
                      key={doctor.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex flex-col md:flex-row gap-6">
                        {/* Doctor Image */}
                        <div className="flex-shrink-0">
                          <img
                            src={doctor.image}
                            alt={displayName}
                            className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-xl"
                          />
                        </div>

                        {/* Doctor Info */}
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="text-xl font-semibold text-gray-900">
                                <Link
                                  to={`/doctor/${doctor.id}`}
                                  className="hover:text-primary transition-colors"
                                >
                                  {displayName}
                                </Link>
                                {doctor.isAvailableToday && (
                                  <CheckCircle className="inline-block ml-2 h-5 w-5 text-accent" />
                                )}
                              </h3>
                              <p className="text-primary font-medium">{displaySpecialty}</p>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="font-medium">{doctor.rating}</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 mt-2">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3 w-3 ${
                                  i < Math.floor(doctor.rating)
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                            <span className="text-xs text-gray-500 ml-1">{displaySpecialty}</span>
                          </div>

                          <div className="mt-4 space-y-2 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <Star className="h-4 w-4 text-gray-400" />
                              <span>{doctor.votes} {t('doctors.votes')}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-gray-400" />
                              <span>{doctor.availability.join(', ')}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-gray-400" />
                              <span>{doctor.clinic}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <DollarSign className="h-4 w-4 text-gray-400" />
                              <span>${doctor.fees.toFixed(2)}</span>
                            </div>
                            {doctor.isAvailableToday && (
                              <div className="flex items-center gap-2 text-accent">
                                <CheckCircle className="h-4 w-4" />
                                <span>{t('doctors.availableToday')}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex-shrink-0 flex flex-col justify-center gap-2">
                          <Link to={`/doctor/${doctor.id}`}>
                            <Button
                              variant="outline"
                              className="w-full md:w-40 border-primary text-primary hover:bg-primary hover:text-white"
                            >
                              {t('doctors.viewProfile')}
                            </Button>
                          </Link>
                          <Link to={`/book-appointment/${doctor.id}`}>
                            <Button className="w-full md:w-40 bg-primary hover:bg-primary-dark">
                              {t('doctors.bookNow')}
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Pagination */}
              <div className="flex justify-center gap-2 mt-8">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant={currentPage === 1 ? 'default' : 'outline'}
                  onClick={() => setCurrentPage(1)}
                  className={currentPage === 1 ? 'bg-primary' : ''}
                >
                  1
                </Button>
                <Button
                  variant={currentPage === 2 ? 'default' : 'outline'}
                  onClick={() => setCurrentPage(2)}
                  className={currentPage === 2 ? 'bg-primary' : ''}
                >
                  2
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 py-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-600">
            {t('footer.copyright')}
          </p>
        </div>
      </footer>
    </div>
  );
}
