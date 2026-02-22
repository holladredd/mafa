import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBook, FaFlask, FaCalculator, FaPalette, FaMusic, FaLaptop, FaTimes } from 'react-icons/fa';

const AcademicsSection = () => {
  const [selectedDept, setSelectedDept] = useState(null);

  const departments = [
    {
      icon: FaBook,
      title: 'Languages & Literature',
      description: 'Comprehensive English, French, and local language programs fostering communication skills and literary appreciation.',
      details: 'Our language department offers advanced courses in English Literature, Creative Writing, French, and Indigenous Languages. Students participate in debate clubs, poetry competitions, and international exchange programs.',
      grades: 'Primary 1 - SS3',
    },
    {
      icon: FaFlask,
      title: 'Sciences',
      description: 'State-of-the-art laboratories for Physics, Chemistry, and Biology with practical, hands-on learning experiences.',
      details: 'Equipped with modern laboratories, our science department covers Physics, Chemistry, Biology, and Agricultural Science. Students engage in science fairs, research projects, and field studies.',
      grades: 'Primary 4 - SS3',
    },
    {
      icon: FaCalculator,
      title: 'Mathematics',
      description: 'Advanced mathematics curriculum developing analytical thinking and problem-solving abilities.',
      details: 'From basic arithmetic to advanced calculus, our mathematics program prepares students for STEM careers. We offer specialized tutoring and participate in national math competitions.',
      grades: 'Primary 1 - SS3',
    },
    {
      icon: FaLaptop,
      title: 'ICT & Computer Science',
      description: 'Modern computer labs teaching programming, digital literacy, and information technology skills.',
      details: 'Our ICT curriculum includes Computer Science, Programming (Python, Java), Web Development, and Digital Literacy. We have dedicated computer labs with high-speed internet access.',
      grades: 'Primary 3 - SS3',
    },
    {
      icon: FaPalette,
      title: 'Arts & Design',
      description: 'Creative programs in visual arts, crafts, and design thinking to nurture artistic talents.',
      details: 'Students explore Fine Arts, Graphic Design, Textile Arts, and Sculpture. Regular exhibitions showcase student creativity and cultural heritage.',
      grades: 'Primary 1 - SS3',
    },
    {
      icon: FaMusic,
      title: 'Performing Arts',
      description: 'Music, drama, and dance programs developing confidence and cultural expression.',
      details: 'Our performing arts department includes Choir, Orchestra, Drama Club, and Traditional Dance. Annual concerts and drama productions are highlights of the school year.',
      grades: 'Primary 1 - SS3',
    },
  ];

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-wide mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Academic Excellence</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive curriculum designed to nurture intellectual growth and practical skills across all grade levels.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedDept(dept)}
              className="bg-white rounded-xl shadow-md p-6 cursor-pointer hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-center w-14 h-14 bg-primary-100 rounded-xl mb-4">
                <dept.icon className="text-2xl text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{dept.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{dept.description}</p>
              <span className="text-primary-600 text-sm font-medium">Click for details →</span>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedDept && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedDept(null)}>
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl max-w-lg w-full p-6 relative" onClick={(e) => e.stopPropagation()}>
                <button onClick={() => setSelectedDept(null)} className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <FaTimes className="text-gray-500" />
                </button>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                    <selectedDept.icon className="text-2xl text-primary-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedDept.title}</h3>
                </div>
                <p className="text-gray-600 mb-4">{selectedDept.details}</p>
                <div className="bg-primary-50 rounded-lg p-4">
                  <p className="text-sm text-primary-800 font-medium">Available Grades: {selectedDept.grades}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default AcademicsSection;
