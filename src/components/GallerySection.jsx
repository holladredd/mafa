import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaExpand } from 'react-icons/fa';

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    { src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Modern Classrooms', category: 'Facilities' },
    { src: 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Science Laboratory', category: 'Facilities' },
    { src: 'https://images.unsplash.com/photo-1544531585-9847b68c8c86?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Sports Day 2023', category: 'Events' },
    { src: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Graduation Ceremony', category: 'Events' },
    { src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Library Resources', category: 'Facilities' },
    { src: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Student Activities', category: 'Campus Life' },
    { src: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Computer Lab', category: 'Facilities' },
    { src: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Campus Grounds', category: 'Campus Life' },
  ];

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-wide mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Campus Gallery</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our world-class facilities and vibrant student life through our gallery.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`relative group overflow-hidden rounded-xl cursor-pointer ${index === 0 || index === 5 ? 'sm:col-span-2 sm:row-span-2' : ''}`}
              onClick={() => setSelectedImage(image)}
            >
              <img src={image.src} alt={image.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white text-xs font-medium uppercase tracking-wider mb-1">{image.category}</p>
                  <h3 className="text-white font-semibold">{image.title}</h3>
                </div>
                <div className="absolute top-4 right-4">
                  <FaExpand className="text-white text-xl" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedImage && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" onClick={() => setSelectedImage(null)}>
              <button className="absolute top-4 right-4 p-2 text-white/80 hover:text-white" onClick={() => setSelectedImage(null)}>
                <FaTimes size={32} />
              </button>
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
                <img src={selectedImage.src} alt={selectedImage.title} className="w-full h-auto max-h-[80vh] object-contain rounded-lg" />
                <div className="mt-4 text-center">
                  <p className="text-white/60 text-sm uppercase tracking-wider">{selectedImage.category}</p>
                  <h3 className="text-white text-xl font-semibold">{selectedImage.title}</h3>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default GallerySection;
