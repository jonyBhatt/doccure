import { motion } from 'framer-motion';
import {
  Calendar,
  MessageCircle,
  Building2,
  Heart,
  Pill,
  FlaskConical,
  Home,
} from 'lucide-react';
import { services } from '@/lib/data';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Calendar,
  MessageCircle,
  Building2,
  Heart,
  Pill,
  FlaskConical,
  Home,
};

export function ServiceCategories() {
  return (
    <section className="relative -mt-10 z-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-4 md:gap-8"
        >
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Heart;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="flex flex-col items-center gap-2 cursor-pointer"
              >
                <div
                  className={`w-16 h-16 md:w-20 md:h-20 rounded-full ${service.bgColor} flex items-center justify-center shadow-lg transition-transform hover:shadow-xl`}
                >
                  <Icon className="h-7 w-7 md:h-8 md:w-8 text-white" />
                </div>
                <span className="text-xs md:text-sm font-medium text-gray-700 text-center max-w-[80px]">
                  {service.name}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
