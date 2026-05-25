import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Tag, ChevronLeft, ChevronRight, Grid3X3, Image } from 'lucide-react';
import SEO from '@/components/SEO';
import { trpc } from '@/lib/trpc';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

const categories = ['All', 'Networking', 'Business Forum', 'Social', 'Gala', 'Board'];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const { data: galleryData } = trpc.gallery.list.useQuery();
  const items = galleryData?.items || [];

  const filteredItems = activeCategory === 'All'
    ? items
    : items.filter((item: any) => item.category === activeCategory);

  const currentIndex = selectedImage ? filteredItems.findIndex((i: any) => i.id === selectedImage.id) : -1;

  const navigateImage = (direction: number) => {
    const newIndex = currentIndex + direction;
    if (newIndex >= 0 && newIndex < filteredItems.length) {
      setSelectedImage(filteredItems[newIndex]);
    }
  };

  return (
    <>
      <SEO
        title="Gallery"
        description="Photo gallery of DanCham events, networking sessions, and business forums in Indonesia."
        keywords="DanCham gallery, Danish business events Indonesia, networking photos, business forum gallery"
        canonical="/gallery"
      />
      <div className="overflow-hidden">
        {/* Hero */}
        <section className="relative min-h-[40vh] flex items-center bg-gradient-hero overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/event-1.jpg')] bg-cover bg-center opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-danish-navy/90 to-danish-navy/70" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 pt-40">
            <FadeIn>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-px bg-warm-gold" />
                <span className="text-warm-gold text-sm font-medium tracking-[0.2em] uppercase">Gallery</span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-sora font-bold text-white leading-tight max-w-4xl mb-6">
                Event <span className="text-gradient-gold">Moments</span>
              </h1>
              <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
                Browse photos from our networking events, business forums, galas, and field trips.
                Each image captures the spirit of collaboration and community that defines DanCham.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Filters */}
        <section className="bg-white border-b border-gray-100 sticky top-20 lg:top-24 z-30">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    activeCategory === cat
                      ? 'bg-danish-navy text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="bg-off-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <StaggerContainer className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6" staggerDelay={0.06}>
              {filteredItems.map((item: any) => (
                <StaggerItem key={item.id}>
                  <button
                    onClick={() => setSelectedImage(item)}
                    className="group relative w-full rounded-2xl overflow-hidden break-inside-avoid shadow-sm hover:shadow-xl transition-all duration-500"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title || 'Gallery image'}
                      className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-danish-navy/80 via-danish-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      {item.title && (
                        <h3 className="text-white font-sora font-semibold text-lg">{item.title}</h3>
                      )}
                      {item.description && (
                        <p className="text-white/70 text-sm mt-1">{item.description}</p>
                      )}
                      <div className="flex items-center gap-3 mt-3">
                        {item.category && (
                          <span className="text-xs text-white/60 flex items-center gap-1">
                            <Tag className="w-3 h-3" /> {item.category}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                </StaggerItem>
              ))}
            </StaggerContainer>

            {filteredItems.length === 0 && (
              <div className="text-center py-20">
                <Image className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-sora font-semibold text-danish-navy mb-2">No Images Found</h3>
                <p className="text-gray-600">Try selecting a different category.</p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center"
            onClick={() => setSelectedImage(null)}
          >
            <div className="absolute inset-0 bg-danish-navy/90 backdrop-blur-md" />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative max-w-5xl w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Navigation */}
              {currentIndex > 0 && (
                <button
                  onClick={() => navigateImage(-1)}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-16 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}
              {currentIndex < filteredItems.length - 1 && (
                <button
                  onClick={() => navigateImage(1)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-16 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}

              <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
                <div className="relative aspect-video">
                  <img
                    src={selectedImage.imageUrl}
                    alt={selectedImage.title || 'Gallery image'}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 lg:p-8">
                  {selectedImage.title && (
                    <h3 className="text-xl font-sora font-semibold text-danish-navy mb-2">{selectedImage.title}</h3>
                  )}
                  {selectedImage.description && (
                    <p className="text-gray-600 mb-4">{selectedImage.description}</p>
                  )}
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    {selectedImage.category && (
                      <span className="flex items-center gap-1">
                        <Tag className="w-4 h-4 text-warm-gold" /> {selectedImage.category}
                      </span>
                    )}
                    {selectedImage.tags && (
                      <span className="flex items-center gap-1">
                        <Grid3X3 className="w-4 h-4 text-warm-gold" /> {selectedImage.tags}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Counter */}
              <div className="text-center mt-4 text-white/50 text-sm">
                {currentIndex + 1} / {filteredItems.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
