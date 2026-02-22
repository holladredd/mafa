import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { FaHistory, FaEye, FaBullseye, FaAward, FaCheckCircle } from 'react-icons/fa';

export default function About() {
  const milestones = [
    { year: '1985', event: 'School founded as Mafa Primary School' },
    { year: '1995', event: 'Expanded to include secondary education' },
    { year: '2005', event: 'New science laboratories constructed' },
    { year: '2015', event: 'Digital learning initiative launched' },
    { year: '2023', event: 'Recognized as leading educational institution' },
  ];

  const values = [
    'Excellence in Education',
    'Integrity and Character',
    'Innovation and Creativity',
    'Community Service',
    'Respect for Diversity',
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <section className="pt-32 pb-16 bg-primary-900 text-white">
          <div className="container-wide mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Discover our journey, mission, and commitment to educational excellence.
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-wide mx-auto px-4">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our History</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                From humble beginnings to educational excellence, our journey spans nearly four decades.
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              {milestones.map((milestone, index) => (
                <motion.div key={index} initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="flex flex-col md:flex-row items-center mb-8">
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:order-2 md:pl-8'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-md">
                      <span className="text-primary-600 font-bold text-lg">{milestone.year}</span>
                      <p className="text-gray-700 mt-2">{milestone.event}</p>
                    </div>
                  </div>
                  <div className="md:w-8 flex justify-center my-4 md:my-0">
                    <div className="w-4 h-4 bg-primary-600 rounded-full" />
                  </div>
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:order-2 md:pl-8' : 'md:pr-8'}`} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-wide mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-primary-50 rounded-2xl p-8">
                <FaEye className="text-4xl text-primary-600 mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-700 leading-relaxed">
                  To be the leading educational institution in the region, recognized for academic excellence, innovative teaching methods, and the holistic development of students who become responsible leaders and change-makers in society.
                </p>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-secondary-50 rounded-2xl p-8">
                <FaBullseye className="text-4xl text-secondary-600 mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-700 leading-relaxed">
                  To provide quality education that nurtures intellectual growth, character development, and practical skills. We are committed to creating a supportive learning environment where every student can discover their potential and achieve excellence.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-wide mx-auto px-4">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {values.map((value, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-sm">
                  <FaCheckCircle className="text-primary-600 text-xl" />
                  <span className="font-medium text-gray-800">{value}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
