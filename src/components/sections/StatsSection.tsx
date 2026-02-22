import { motion } from 'framer-motion';
import { StatItem } from '@/components/shared/StatItem';
import { stats } from '@/lib/data';

const statColors = [
  'bg-primary',
  'bg-purple-500',
  'bg-orange-500',
  'bg-pink-500',
  'bg-yellow-500',
];

export function StatsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <StatItem
                value={stat.value}
                label={stat.label}
                suffix={stat.suffix}
                color={statColors[index]}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
