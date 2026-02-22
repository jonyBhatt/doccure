import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Search, UserCheck, Calendar, MessageSquare } from 'lucide-react';
import { SectionBadge } from '@/components/shared/SectionBadge';

const accordionItems = [
  {
    id: 'vision',
    title: '01. Our Vision',
    content:
      'We envision a community where everyone has access to high-quality healthcare and the resources they need to lead healthy, fulfilling lives.',
  },
  {
    id: 'mission',
    title: '02. Our Mission',
    content:
      'Our mission is to connect patients with the best healthcare providers, making quality medical care accessible, affordable, and convenient for everyone.',
  },
];

const features = [
  {
    icon: Search,
    title: 'Search For Doctors',
    description:
      'Search for a doctor based on specialization, location, or availability for your Treatments.',
    color: 'bg-blue-500',
  },
  {
    icon: UserCheck,
    title: 'Check Doctor Profile',
    description:
      'Explore detailed doctor profiles on our platform to make informed healthcare decisions.',
    color: 'bg-orange-500',
  },
  {
    icon: Calendar,
    title: 'Schedule Appointment',
    description:
      'After choose your preferred doctor, select a convenient time slot, & confirm your appointment.',
    color: 'bg-cyan-500',
  },
  {
    icon: MessageSquare,
    title: 'Get Your Solution',
    description:
      'Discuss your health concerns with the doctor and receive the personalized advice & with solution.',
    color: 'bg-indigo-500',
  },
];

export function WhyBookWithUsSection() {
  const [openItem, setOpenItem] = useState<string | null>('vision');

  return (
    <section className="py-16 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <img
                src="/images/blog/blog-1.jpg"
                alt="Healthcare"
                className="w-full h-48 object-cover rounded-2xl"
              />
              <img
                src="/images/specialties/cardiology.jpg"
                alt="Medical"
                className="w-full h-48 object-cover rounded-2xl"
              />
            </div>
            <div className="space-y-4 pt-8">
              <img
                src="/images/blog/consultation.jpg"
                alt="Consultation"
                className="w-full h-48 object-cover rounded-2xl"
              />
              <img
                src="/images/specialties/laboratory.jpg"
                alt="Laboratory"
                className="w-full h-48 object-cover rounded-2xl"
              />
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionBadge text="Why Book With Us" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-4">
              We are committed to understanding{' '}
              <span className="text-primary">your unique needs</span> and delivering care
            </h2>
            <p className="text-gray-400 mb-8">
              As a trusted healthcare provider in our community, we are passionate about
              promoting health and wellness beyond the clinic. We actively engage in community
              outreach programs, health fairs, and educational workshops.
            </p>

            {/* Accordion */}
            <div className="space-y-3 mb-8">
              {accordionItems.map((item) => (
                <div
                  key={item.id}
                  className="border border-gray-700 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenItem(openItem === item.id ? null : item.id)}
                    className="w-full flex items-center justify-between p-4 text-left"
                  >
                    <span className="text-white font-medium">{item.title}</span>
                    {openItem === item.id ? (
                      <Minus className="h-5 w-5 text-primary" />
                    ) : (
                      <Plus className="h-5 w-5 text-primary" />
                    )}
                  </button>
                  <AnimatePresence>
                    {openItem === item.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 pb-4 text-gray-400 text-sm">{item.content}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Features */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div
                className={`w-14 h-14 mx-auto mb-4 rounded-xl ${feature.color} flex items-center justify-center`}
              >
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
