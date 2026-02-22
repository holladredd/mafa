import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaFileAlt, FaCalendarCheck, FaClipboardCheck, FaGraduationCap, FaArrowRight } from 'react-icons/fa';

const AdmissionsSection = () => {
  const [emailStatus, setEmailStatus] = useState('');

  const steps = [
    { icon: FaFileAlt, title: 'Submit Application', description: 'Complete the online application form with student details and academic history.' },
    { icon: FaCalendarCheck, title: 'Entrance Exam', description: 'Schedule and take the entrance assessment test appropriate for the grade level.' },
    { icon: FaClipboardCheck, title: 'Interview', description: 'Attend a brief interview with parents/guardians and the student.' },
    { icon: FaGraduationCap, title: 'Enrollment', description: 'Complete registration, pay fees, and receive welcome package.' },
  ];

  const handleEmailClick = async () => {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Prospective Student',
          email: 'admissions@mafacollege.edu',
          message: 'I am interested in admission information for Mafa Comprehensive College.',
        }),
      });
      
      if (response.ok) {
        setEmailStatus('Email sent successfully! We will contact you shortly.');
      } else {
        setEmailStatus('Failed to send email. Please try again.');
      }
    } catch (error) {
      setEmailStatus('An error occurred. Please contact us directly.');
    }
  };

  return (
    <section className="section-padding bg-white">
      <div className="container-wide mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Admissions Process</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join our community of learners. Follow these simple steps to begin your journey with us.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }} className="relative">
              <div className="bg-gray-50 rounded-xl p-6 h-full">
                <div className="flex items-center justify-center w-16 h-16 bg-primary-600 rounded-full mb-4 text-white text-2xl font-bold">
                  {index + 1}
                </div>
                <step.icon className="text-3xl text-primary-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <FaArrowRight className="text-primary-400 text-2xl" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-primary-900 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Apply?</h3>
          <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
            Applications for the 2024/2025 academic session are now open. Limited spaces available for transfer students.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleEmailClick} className="px-8 py-4 bg-secondary-500 hover:bg-secondary-600 rounded-full font-semibold text-lg transition-colors flex items-center space-x-2">
              <span>Request Information</span>
              <FaArrowRight />
            </motion.button>
            <a href="tel:+1234567890" className="px-8 py-4 bg-white/10 hover:bg-white/20 rounded-full font-semibold text-lg transition-colors">
              Call Admissions Office
            </a>
          </div>
          {emailStatus && (
            <p className={`mt-4 text-sm ${emailStatus.includes('success') ? 'text-green-400' : 'text-red-400'}`}>
              {emailStatus}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default AdmissionsSection;
