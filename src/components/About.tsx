import { motion } from 'motion/react';
import { Award, Clock, Users, TrendingUp } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Accounting Professional"
              className="rounded-2xl shadow-lg w-full h-[400px] object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Your Trusted Financial Partner in India
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              As a qualified Chartered Accountant with over 5 years of dedicated professional experience, I specialize in delivering precise, compliant, and strategic financial solutions.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Whether you are an individual seeking tax filing assistance or a business requiring comprehensive auditing and GST compliance, my goal is to simplify the complexities of finance so you can focus on growth.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="h-6 w-6 text-blue-600" />
                  <h4 className="text-xl font-bold text-gray-900">5+ Years</h4>
                </div>
                <p className="text-gray-600 text-sm">Professional Experience</p>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Award className="h-6 w-6 text-blue-600" />
                  <h4 className="text-xl font-bold text-gray-900">Certified</h4>
                </div>
                <p className="text-gray-600 text-sm">Chartered Accountant</p>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Users className="h-6 w-6 text-blue-600" />
                  <h4 className="text-xl font-bold text-gray-900">100+</h4>
                </div>
                <p className="text-gray-600 text-sm">Happy Clients</p>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                  <h4 className="text-xl font-bold text-gray-900">100%</h4>
                </div>
                <p className="text-gray-600 text-sm">Compliance Rate</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
