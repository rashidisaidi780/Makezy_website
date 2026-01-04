import { Mail, Phone, MapPin, Facebook, Linkedin, Twitter, Github, Instagram } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (page: string) => {
    if (onNavigate) {
      onNavigate(page);
    }
  };

  return (
    <footer className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-t-2 border-yellow-500">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <Logo size="md" color="white" />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Delivering innovative tech solutions for your business growth and digital transformation.
            </p>
            {/* Social Media Icons */}
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/makezy_tech?igsh=MWpvMzhudWUwazE4dw=="
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800 hover:bg-yellow-500 rounded-lg transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={18} className="text-slate-300 hover:text-slate-900" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800 hover:bg-sky-500 rounded-lg transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook size={18} className="text-slate-300 hover:text-white" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors duration-200"
                aria-label="GitHub"
              >
                <Github size={18} className="text-slate-300" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 flex items-center space-x-2">
              <span className="h-1 w-6 bg-yellow-500 rounded-full"></span>
              <span>Quick Links</span>
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNavClick('home')}
                  className="text-slate-400 hover:text-yellow-400 transition-colors duration-200 text-sm"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="text-slate-400 hover:text-yellow-400 transition-colors duration-200 text-sm"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('services')}
                  className="text-slate-400 hover:text-yellow-400 transition-colors duration-200 text-sm"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('portfolio')}
                  className="text-slate-400 hover:text-yellow-400 transition-colors duration-200 text-sm"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="text-slate-400 hover:text-yellow-400 transition-colors duration-200 text-sm"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 flex items-center space-x-2">
              <span className="h-1 w-6 bg-sky-500 rounded-full"></span>
              <span>Services</span>
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-slate-400 hover:text-sky-400 transition-colors duration-200 text-sm">
                  Software Development
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-sky-400 transition-colors duration-200 text-sm">
                  Security Systems
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-sky-400 transition-colors duration-200 text-sm">
                  Smart Access Solutions
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-sky-400 transition-colors duration-200 text-sm">
                  Mobile Applications
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-sky-400 transition-colors duration-200 text-sm">
                  Consulting
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-sky-400 transition-colors duration-200 text-sm">
                  etc...
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4 flex items-center space-x-2">
              <span className="h-1 w-6 bg-blue-500 rounded-full"></span>
              <span>Contact Info</span>
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Mail size={18} className="text-yellow-500 mt-0.5 flex-shrink-0" />
                <a href="mailto:info@makezy.com" className="text-slate-400 hover:text-yellow-400 transition-colors duration-200 text-sm">
                  info@makezy.com
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Phone size={18} className="text-sky-400 mt-0.5 flex-shrink-0" />
                <a href="tel:+1234567890" className="text-slate-400 hover:text-sky-400 transition-colors duration-200 text-sm">
                  +255 758 018 277 / +255 679673448
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <span className="text-slate-400 text-sm">
                  Madale, <br />
                  Dar es salaam 
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 pt-8 mt-8">
          {/* Bottom Footer */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm text-center md:text-left">
              &copy; {currentYear} Makezy. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-slate-500 hover:text-yellow-400 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-500 hover:text-sky-400 transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-slate-500 hover:text-blue-400 transition-colors duration-200">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
