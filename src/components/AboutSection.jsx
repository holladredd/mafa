import { motion } from 'framer-motion';
import { FaAward, FaHistory, FaEye, FaBullseye } from 'react-icons/fa';

const AboutSection = () => {
  const features = [
    {
      icon: FaHistory,
      title: 'Our History',
      description: 'Founded in 1985, Mafa College has grown from a small primary school to a comprehensive educational institution serving over 2,500 students.',
    },
    {
      icon: FaEye,
      title: 'Our Vision',
      description: 'To be the leading educational institution in the region, producing well-rounded individuals who excel academically and contribute positively to society.',
    },
    {
      icon: FaBullseye,
      title: 'Our Mission',
      description: 'To provide quality education that nurtures intellectual growth, character development, and practical skills for the 21st century.',
    },
    {
      icon: FaAward,
      title: 'Achievements',
      description: 'Consistently ranked among top schools in national examinations with numerous awards in sports, science fairs, and cultural competitions.',
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-wide mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Our Institution</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our commitment to excellence in education and holistic student development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <img src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Students in classroom" className="rounded-2xl shadow-2xl w-full" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">A Legacy of Excellence</h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              For nearly four decades, Mafa Comprehensive College and Primary School has been at the forefront of educational innovation. Our state-of-the-art facilities, dedicated faculty, and comprehensive curriculum create an environment where every student can thrive.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We believe in nurturing not just academic excellence, but also character, creativity, and critical thinking skills that prepare our students for success in an ever-changing world.
            </p>
            <button className="px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors">
              Read Our Full Story
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }} className="p-6 bg-gray-50 rounded-xl hover:bg-primary-50 transition-colors">
              <feature.icon className="text-3xl text-primary-600 mb-4" />
              <h4 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h4>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
