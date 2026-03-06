import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Calculator } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="pt-24 pb-12 md:pt-32 md:pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-6">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
              Chartered Accountant in India
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Expert Financial & <span className="text-blue-600">Tax Consulting</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg">
              With 5+ years of professional experience, we provide comprehensive accounting, GST, auditing, and tax filing services to help your business thrive.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors">
                Book a Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a href="#services" className="inline-flex justify-center items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors">
                Explore Services
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="flex items-center text-gray-600">
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-2" />
                <span>5+ Years Experience</span>
              </div>
              <div className="flex items-center text-gray-600">
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-2" />
                <span>Certified CA</span>
              </div>
              <div className="flex items-center text-gray-600">
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-2" />
                <span>100% Compliance</span>
              </div>
              <div className="flex items-center text-gray-600">
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-2" />
                <span>Personalized Service</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-blue-50 rounded-3xl transform rotate-3 scale-105 -z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Professional Accounting"
              className="rounded-3xl shadow-xl object-cover h-[500px] w-full"
              referrerPolicy="no-referrer"
            />
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                <Calculator className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Trusted by</p>
                <p className="text-xl font-bold text-gray-900">100+ Clients</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
