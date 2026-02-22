import { motion } from 'framer-motion';
import { Phone, UserCheck, Clock } from 'lucide-react';
import { SectionBadge } from '@/components/shared/SectionBadge';

const features = [
  {
    icon: Phone,
    title: 'Follow-Up Care',
    description:
      'We ensure continuity of care through regular follow-ups and communication, helping you stay on track with health goals.',
  },
  {
    icon: UserCheck,
    title: 'Patient-Centered Approach',
    description:
      'We prioritize your comfort and preferences, tailoring our services to meet your individual needs and Care from Our Experts.',
  },
  {
    icon: Clock,
    title: 'Convenient Access',
    description:
      'Easily book appointments online or through our dedicated customer service team, with flexible hours to fit your schedule.',
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <SectionBadge text="Compelling Reasons to Choose" />
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4">Appliance</h2>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
