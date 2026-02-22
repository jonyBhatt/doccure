import { motion } from 'framer-motion';
import { Apple, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AppDownloadSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-r from-primary to-secondary rounded-3xl overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-8 items-center p-8 md:p-12">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Download the Doccure App today!
              </h2>
              <p className="text-white/80 mb-8">
                To download an app related to a doctor or medical services, you would
                typically visit the app store on your device.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  variant="secondary"
                  className="bg-black hover:bg-gray-900 text-white border-0"
                >
                  <Play className="h-5 w-5 mr-2" />
                  Google Play
                </Button>
                <Button
                  variant="secondary"
                  className="bg-black hover:bg-gray-900 text-white border-0"
                >
                  <Apple className="h-5 w-5 mr-2" />
                  App Store
                </Button>
              </div>
            </motion.div>

            {/* Right Content - Phone Mockups */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative hidden lg:flex justify-center items-end gap-4"
            >
              <div className="relative w-48 h-80 bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-gray-900 transform -rotate-6">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-20 h-6 bg-gray-900 rounded-b-xl" />
                <img
                  src="/images/blog/blog-2.jpg"
                  alt="App Screen 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative w-48 h-80 bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-gray-900 transform rotate-6 -mb-8">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-20 h-6 bg-gray-900 rounded-b-xl" />
                <img
                  src="/images/blog/blog-1.jpg"
                  alt="App Screen 2"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
        </div>
      </div>
    </section>
  );
}
