import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GallerySection from '../components/GallerySection';

export default function Gallery() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <section className="pt-32 pb-16 bg-primary-900 text-white">
          <div className="container-wide mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Photo Gallery</h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Explore moments from our vibrant school community.
            </p>
          </div>
        </section>
        <GallerySection />
      </main>
      <Footer />
    </div>
  );
}
