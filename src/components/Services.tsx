import { motion } from 'motion/react';
import { FileText, PieChart, ShieldCheck, Briefcase, Calculator, Landmark } from 'lucide-react';

const services = [
  {
    title: 'Tax Consulting',
    description: 'Strategic tax planning and advisory services to optimize your tax liabilities legally and efficiently.',
    icon: PieChart,
  },
  {
    title: 'GST Services',
    description: 'End-to-end GST registration, regular return filing, compliance, and advisory for businesses.',
    icon: FileText,
  },
  {
    title: 'Auditing & Assurance',
    description: 'Statutory audits, internal audits, and tax audits ensuring accuracy and regulatory compliance.',
    icon: ShieldCheck,
  },
  {
    title: 'Income Tax Filing',
    description: 'Hassle-free ITR filing for individuals, professionals, and corporate entities.',
    icon: Landmark,
  },
  {
    title: 'Accounting & Bookkeeping',
    description: 'Maintaining accurate financial records, ledger management, and financial statement preparation.',
    icon: Calculator,
  },
  {
    title: 'Business Advisory',
    description: 'Financial modeling, project reports, and consulting for startups and growing businesses.',
    icon: Briefcase,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Comprehensive Financial Services</h2>
          <p className="text-lg text-gray-600">
            We offer a wide range of professional services tailored to meet the unique financial and regulatory needs of your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
