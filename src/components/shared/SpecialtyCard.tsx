import { motion } from 'framer-motion';
import { Heart, Smile, Brain, Bone, Microscope, Scan, Eye } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Specialty } from '@/types';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart,
  Smile,
  Brain,
  Bone,
  Microscope,
  Scan,
  Eye,
};

interface SpecialtyCardProps {
  specialty: Specialty;
}

export function SpecialtyCard({ specialty }: SpecialtyCardProps) {
  const { t } = useTranslation();
  const Icon = iconMap[specialty.icon] || Heart;
  
  // Get translated name
  const displayName = specialty.nameKey ? t(specialty.nameKey) : specialty.name;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="relative group cursor-pointer"
    >
      <div className="relative h-[280px] rounded-2xl overflow-hidden">
        {/* Background Image */}
        <img
          src={specialty.image}
          alt={displayName}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3 group-hover:bg-primary transition-colors">
            <Icon className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-semibold">{displayName}</h3>
          <p className="text-sm text-white/80">{specialty.doctorCount} {t('specialities.doctors')}</p>
        </div>
      </div>
    </motion.div>
  );
}
