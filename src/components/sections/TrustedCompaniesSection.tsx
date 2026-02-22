import { motion } from 'framer-motion';
import { trustedCompanies } from '@/lib/data';

export function TrustedCompaniesSection() {
  // Double the companies array for seamless loop
  const allCompanies = [...trustedCompanies, ...trustedCompanies];

  return (
    <section className="py-12 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-gray-400 mb-8"
        >
          Trusted by 5+ million people at companies like
        </motion.p>

        {/* Marquee Container */}
        <div className="relative overflow-hidden">
          {/* Gradient Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-dark to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-dark to-transparent z-10" />

          {/* Scrolling Content */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex animate-marquee"
          >
            {allCompanies.map((company, index) => (
              <div
                key={`${company}-${index}`}
                className="flex-shrink-0 px-8 py-4"
              >
                <span className="text-xl font-semibold text-gray-500 hover:text-gray-300 transition-colors cursor-pointer">
                  {company}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
