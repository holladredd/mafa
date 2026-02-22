import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AcademicsSection from '../components/AcademicsSection';
import { motion } from 'framer-motion';
import { FaBook, FaCalculator, FaFlask } from 'react-icons/fa';

export default function Academics() {
  const gradeLevels = [
    {
      level: 'Primary School',
      grades: 'Primary 1 - 6',
      age: 'Ages 5-11',
      description: 'Foundation years focusing on literacy, numeracy, and social development.',
      subjects: ['English', 'Mathematics', 'Science', 'Social Studies', 'Arts', 'Physical Education'],
    },
    {
      level: 'Junior Secondary',
      grades: 'JSS 1 - 3',
      age: 'Ages 11-14',
      description: 'Transitional phase introducing specialized subjects and critical thinking.',
      subjects: ['English', 'Mathematics', 'Basic Science', 'Social Studies', 'Civic Education', 'Computer Studies'],
    },
    {
      level: 'Senior Secondary',
      grades: 'SS 1 - 3',
      age: 'Ages 14-17',
      description: 'Preparation for higher education with science, arts, and commercial tracks.',
      subjects: ['Advanced Sciences', 'Literature', 'Economics', 'Further Mathematics', 'Government', 'Technical Drawing'],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <section className="pt-32 pb-16 bg-primary-900 text-white">
          <div className="container-wide mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Academic Programs</h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Comprehensive curriculum designed for excellence at every educational level.
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-wide mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              {gradeLevels.map((level, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                  <div className="bg-primary-600 text-white p-6">
                    <h3 className="text-2xl font-bold mb-2">{level.level}</h3>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="flex items-center"><FaBook className="mr-2" />{level.grades}</span>
                      <span>{level.age}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 mb-4">{level.description}</p>
                    <h4 className="font-semibold text-gray-900 mb-3">Key Subjects:</h4>
                    <ul className="space-y-2">
                      {level.subjects.map((subject, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <span className="w-2 h-2 bg-primary-500 rounded-full mr-2" />
                          {subject}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <AcademicsSection />
      </main>
      <Footer />
    </div>
  );
}
