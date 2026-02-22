import { Link } from 'react-router-dom';
import { Send, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { footerLinks } from '@/lib/data';

export function Footer() {
  return (
    <footer className="bg-gray-50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Documentation */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Documentation</h4>
            <ul className="space-y-2">
              {footerLinks.documentation.map((link) => (
                <li key={link}>
                  <Link
                    to="#"
                    className="text-sm text-gray-600 hover:text-primary transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Treatments</h4>
            <ul className="space-y-2">
              {footerLinks.treatments.map((link) => (
                <li key={link}>
                  <Link
                    to="#"
                    className="text-sm text-gray-600 hover:text-primary transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialities */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Specialities</h4>
            <ul className="space-y-2">
              {footerLinks.specialities.map((link) => (
                <li key={link}>
                  <Link
                    to="#"
                    className="text-sm text-gray-600 hover:text-primary transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Utilities */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Utilities</h4>
            <ul className="space-y-2">
              {footerLinks.utilities.map((link) => (
                <li key={link}>
                  <Link
                    to="#"
                    className="text-sm text-gray-600 hover:text-primary transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Newsletter</h4>
            <p className="text-sm text-gray-600 mb-4">
              Subscribe & Stay Updated from the Doccure
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter Email"
                className="flex-1"
              />
              <Button className="bg-primary hover:bg-primary-dark px-4">
                <Send className="h-4 w-4" />
              </Button>
            </div>

            {/* Social Links */}
            <div className="mt-6">
              <p className="text-sm font-medium text-gray-900 mb-3">Connect With Us</p>
              <div className="flex gap-2">
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                  <Link
                    key={index}
                    to="#"
                    className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-600">
              © 2026 Doccure. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                to="#"
                className="text-sm text-gray-600 hover:text-primary transition-colors"
              >
                Terms and Conditions
              </Link>
              <Link
                to="#"
                className="text-sm text-gray-600 hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
