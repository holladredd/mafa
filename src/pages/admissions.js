import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AdmissionsSection from '../components/AdmissionsSection';
import { motion } from 'framer-motion';
import { FaDownload, FaFileAlt, FaMoneyBillWave } from 'react-icons/fa';

export default function Admissions() {
  const requirements = [
    'Completed application form',
    'Birth certificate',
    'Previous school records',
    'Passport photographs',
    'Medical fitness certificate',
    'Entrance examination',
  ];

  const fees = [
    { item: 'Application Form', amount: '$50' },
    { item: 'Tuition (per term)', amount: '$1,500' },
    { item: 'Development Levy', amount: '$200' },
    { item: 'Textbooks & Materials', amount: '$300' },
    { item: 'Uniform & Sportswear', amount: '$150' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <section className="pt-32 pb-16 bg-primary-900 text-white">
          <div className="container-wide mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Admissions</h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Begin your journey to excellence. Join our community of learners.
            </p>
          </div>
        </section>

        <AdmissionsSection />

        <section className="section-padding bg-white">
          <div className="container-wide mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <FaFileAlt className="mr-3 text-primary-600" />
                  Admission Requirements
                </h3>
                <ul className="space-y-4">
                  {requirements.map((req, index) => (
                    <li key={index} className="flex items-start">
                      <span className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold mr-4">
                        {index + 1}
                      </span>
                      <span className="text-gray-700">{req}</span>
                    </li>
                  ))}
                </ul>
                <motion.button whileHover={{ scale: 1.02 }} className="mt-8 flex items-center space-x-2 px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors">
                  <FaDownload />
                  <span>Download Application Form</span>
                </motion.button>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <FaMoneyBillWave className="mr-3 text-secondary-600" />
                  Fee Structure
                </h3>
                <div className="bg-gray-50 rounded-xl overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Item</th>
                        <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {fees.map((fee, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 text-sm text-gray-700">{fee.item}</td>
                          <td className="px-6 py-4 text-sm text-gray-900 font-medium text-right">{fee.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-4 text-sm text-gray-500">
                  * Fees are subject to review. Payment plans available for families with multiple children.
                </p>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
