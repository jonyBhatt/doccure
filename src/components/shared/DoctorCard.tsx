import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Star, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Doctor } from '@/types';

interface DoctorCardProps {
  doctor: Doctor;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  const { t } = useTranslation();
  
  // Get translated name and specialty
  const displayName = doctor.nameKey ? t(doctor.nameKey) : doctor.name;
  const displaySpecialty = doctor.specialtyKey ? t(doctor.specialtyKey) : doctor.specialty;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl shadow-card overflow-hidden hover:shadow-card-hover transition-shadow"
    >
      {/* Image */}
      <div className="relative aspect-square bg-gray-100">
        <img
          src={doctor.image}
          alt={displayName}
          className="w-full h-full object-cover"
        />
        {doctor.rating > 0 && (
          <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 bg-white rounded-lg shadow-md">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-medium">{doctor.rating}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="text-sm text-primary font-medium mb-1">{displaySpecialty}</p>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">
          <Link to={`/doctor/${doctor.id}`} className="hover:text-primary transition-colors">
            {displayName}
          </Link>
        </h3>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">{t('doctors.consultationFees')}</p>
            <p className="text-lg font-bold text-orange-500">${doctor.fees.toFixed(2)}</p>
          </div>
          <Link to={`/book-appointment/${doctor.id}`}>
            <Button
              size="sm"
              className="bg-dark hover:bg-dark-light text-white"
            >
              <Calendar className="h-4 w-4 mr-1" />
              {t('doctors.bookNow')}
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
