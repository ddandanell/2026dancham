import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Home } from 'lucide-react';
import SEO from '@/components/SEO';

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found"
        description="The page you are looking for does not exist. Return to DanCham's homepage."
        noindex
      />
      <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-[8rem] font-sora font-bold text-danish-navy/10 leading-none select-none">
              404
            </div>
            <h1 className="text-3xl sm:text-4xl font-sora font-bold text-danish-navy -mt-8 mb-4">
              Page Not Found
            </h1>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Sorry, the page you are looking for does not exist or has been moved.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-danish-navy text-white rounded-xl font-semibold hover:bg-danish-navy/90 transition-colors"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-danish-navy/20 text-danish-navy rounded-xl font-semibold hover:border-danish-navy/40 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 pt-8 border-t border-gray-200"
          >
            <p className="text-sm text-gray-600 mb-4">
              Looking for something specific?
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {[
                { label: 'About', path: '/about' },
                { label: 'Membership', path: '/membership' },
                { label: 'Events', path: '/events' },
                { label: 'Contact', path: '/contact' },
                { label: 'Join', path: '/join' },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="px-4 py-2 text-sm text-danish-navy bg-white border border-gray-200 rounded-lg hover:border-warm-gold hover:text-warm-gold transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
