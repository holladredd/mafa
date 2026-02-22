import { motion } from 'framer-motion';

const InfoCard = ({ icon: Icon, title, value, description, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
    >
      <div className="flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mb-4">
        <Icon className="text-2xl text-primary-600" />
      </div>
      <h3 className="text-3xl font-bold text-gray-900 mb-2">{value}</h3>
      <p className="text-lg font-semibold text-gray-700 mb-1">{title}</p>
      <p className="text-gray-500 text-sm">{description}</p>
    </motion.div>
  );
};

export default InfoCard;
