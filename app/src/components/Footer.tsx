import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, ArrowUpRight } from 'lucide-react';
import { useSettings } from '@/hooks/useSettings';

const footerLinks = {
  organization: [
    { label: 'About Us', path: '/about' },
    { label: 'Board of Directors', path: '/about#board' },
    { label: 'Membership', path: '/membership' },
    { label: 'Events', path: '/events' },
    { label: 'Gallery', path: '/gallery' },
  ],
  resources: [
    { label: 'News & Insights', path: '/news' },
    { label: 'Support for Members', path: '/support' },
    { label: 'Regional Network', path: '/regional-network' },
    { label: 'Member Directory', path: '/members' },
  ],
  getInvolved: [
    { label: 'Join DanCham', path: '/join' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Become a Partner', path: '/regional-network' },
  ],
};

export default function Footer() {
  const { settings } = useSettings();
  return (
    <footer className="bg-danish-navy relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-warm-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-danish-red/5 rounded-full blur-3xl" />

      <div className="relative">
        {/* CTA Section */}
        <div className="border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <p className="text-warm-gold font-medium text-sm tracking-widest uppercase mb-3">Ready to Connect?</p>
                <h3 className="text-3xl lg:text-4xl font-sora font-bold text-white max-w-xl">
                  Join Denmark's premier business community in Indonesia
                </h3>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link
                  to="/join"
                  className="group px-8 py-4 bg-warm-gold text-danish-navy font-semibold rounded-full hover:bg-white transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Join Now
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
                <Link
                  to="/contact"
                  className="px-8 py-4 border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300"
                >
                  Contact Us
                </Link>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Main Footer */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-4"
            >
              <div className="flex items-center gap-3 mb-6">
                <img
                  src="/images/dancham-logo.png"
                  alt="DanCham Indonesia"
                  className="h-14 w-auto brightness-0 invert"
                />
              </div>
              <p className="text-white/60 text-sm leading-relaxed max-w-sm mb-6">
                The Danish-Indonesian Business Chamber bridges Danish and Indonesian businesses,
                fostering growth, collaboration, and cultural exchange since 1984.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://www.linkedin.com/company/dancham-indonesia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-warm-gold hover:border-warm-gold/30 hover:bg-warm-gold/10 transition-all duration-300"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Links */}
            <div className="lg:col-span-2">
              <h4 className="text-white font-semibold text-sm mb-5">Organization</h4>
              <ul className="space-y-3">
                {footerLinks.organization.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-white/50 text-sm hover:text-warm-gold transition-colors duration-300 flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-white font-semibold text-sm mb-5">Resources</h4>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-white/50 text-sm hover:text-warm-gold transition-colors duration-300 flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-white font-semibold text-sm mb-5">Get Involved</h4>
              <ul className="space-y-3">
                {footerLinks.getInvolved.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-white/50 text-sm hover:text-warm-gold transition-colors duration-300 flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2">
              <h4 className="text-white font-semibold text-sm mb-5">Contact</h4>
              <ul className="space-y-3">
                <li>
                  <a href={`mailto:${settings.email}`} className="text-white/50 text-sm hover:text-warm-gold transition-colors flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {settings.email || 'admin@dancham.id'}
                  </a>
                </li>
                {settings.phone && (
                  <li>
                    <a href={`tel:${settings.phone}`} className="text-white/50 text-sm hover:text-warm-gold transition-colors flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      {settings.phone}
                    </a>
                  </li>
                )}
                <li className="text-white/50 text-sm flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{settings.address || 'Alamanda Tower, Jakarta'}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Bar */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-white/30 text-xs">
                &copy; {new Date().getFullYear()} DanCham Indonesia. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                <Link to="/membership" className="text-white/30 text-xs hover:text-warm-gold transition-colors">
                  Membership
                </Link>
                <Link to="/events" className="text-white/30 text-xs hover:text-warm-gold transition-colors">
                  Events
                </Link>
                <Link to="/contact" className="text-white/30 text-xs hover:text-warm-gold transition-colors">
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
