import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Menu,
  Stethoscope,
  LogIn,
  UserPlus,
  LayoutDashboard,
  LogOut,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { useAuth } from '@/contexts/AuthContext';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';

const navLinks = [
  { label: 'nav.home', href: '/' },
  { label: 'nav.doctors', href: '/search-doctors' },
  { label: 'nav.specialities', href: '/search-doctors' },
  { label: 'nav.contact', href: '#contact' },
];

export function Navbar() {
  const { t } = useTranslation();
  const { isScrolled } = useScrollPosition();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md'
          : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Stethoscope className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">{t('app.name')}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors"
              >
                {t(item.label)}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher />
            
            {isAuthenticated ? (
              <>
                <Link to="/dashboard">
                  <Button variant="ghost" size="sm" className="text-gray-600">
                    <LayoutDashboard className="h-4 w-4 mr-2" />
                    {t('nav.dashboard')}
                  </Button>
                </Link>
                <div className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full">
                  <User className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-700">{user?.name}</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="border-red-300 text-red-600 hover:bg-red-50"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  {t('nav.logout')}
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-white"
                  onClick={() => navigate('/login')}
                >
                  <LogIn className="h-4 w-4 mr-2" />
                  {t('nav.login')}
                </Button>
                <Button
                  className="bg-dark hover:bg-dark-light text-white"
                  onClick={() => navigate('/register')}
                >
                  <UserPlus className="h-4 w-4 mr-2" />
                  {t('nav.register')}
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-6 mt-8">
                <Link to="/" className="flex items-center gap-2 mb-4" onClick={() => setIsOpen(false)}>
                  <Stethoscope className="h-8 w-8 text-primary" />
                  <span className="text-2xl font-bold text-primary">{t('app.name')}</span>
                </Link>

                <div className="flex items-center gap-2">
                  <LanguageSwitcher />
                </div>

                {isAuthenticated && (
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <User className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="font-medium text-gray-900">{user?.name}</p>
                      <p className="text-sm text-gray-500 capitalize">{user?.role}</p>
                    </div>
                  </div>
                )}

                <nav className="flex flex-col gap-2">
                  {navLinks.map((item) => (
                    <Link
                      key={item.label}
                      to={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      {t(item.label)}
                    </Link>
                  ))}
                </nav>

                {isAuthenticated && (
                  <Link
                    to="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <LayoutDashboard className="h-4 w-4 inline mr-2" />
                    {t('nav.dashboard')}
                  </Link>
                )}

                <div className="flex flex-col gap-3 mt-4">
                  {isAuthenticated ? (
                    <Button
                      variant="outline"
                      onClick={() => {
                        handleLogout();
                        setIsOpen(false);
                      }}
                      className="border-red-300 text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      {t('nav.logout')}
                    </Button>
                  ) : (
                    <>
                      <Button
                        variant="outline"
                        className="border-primary text-primary"
                        onClick={() => {
                          navigate('/login');
                          setIsOpen(false);
                        }}
                      >
                        <LogIn className="h-4 w-4 mr-2" />
                        {t('nav.login')}
                      </Button>
                      <Button
                        className="bg-dark hover:bg-dark-light text-white"
                        onClick={() => {
                          navigate('/register');
                          setIsOpen(false);
                        }}
                      >
                        <UserPlus className="h-4 w-4 mr-2" />
                        {t('nav.register')}
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
