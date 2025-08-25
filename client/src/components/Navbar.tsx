import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import logoImage from "@assets/20250821_061735_0000_1755739062040.png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 py-4 ${
          isScrolled ? "glass-white shadow-lg" : ""
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <motion.div
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
                <img 
                  src={logoImage} 
                  alt="StudyWise Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-montserrat font-bold text-2xl text-gradient">
                StudyWise
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <motion.button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className="font-medium hover:text-emerald-500 transition-all duration-300 relative"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  data-testid={`nav-${link.name.toLowerCase().replace(" ", "-")}`}
                >
                  {link.name}
                  <motion.div
                    className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-500 to-emerald-600"
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                  />
                </motion.button>
              ))}
            </div>

            {/* Auth Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              <Link href="/signin">
                <motion.button
                  className="text-gray-700 hover:text-emerald-500 px-4 py-2 rounded-lg font-medium transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  data-testid="button-sign-in-nav"
                >
                  Sign In
                </motion.button>
              </Link>
              
              <Link href="/signup">
                <motion.button
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-3 rounded-xl font-montserrat font-semibold hover-glow transition-all duration-300"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 8px 20px rgba(34, 197, 94, 0.3)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  data-testid="button-sign-up-nav"
                >
                  Get Started
                </motion.button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden text-2xl"
              data-testid="button-mobile-menu"
            >
              <Menu />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        className={`fixed top-0 right-0 h-full w-80 glass-white z-50 lg:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-200 ease-out`}
        initial={{ x: "100%" }}
        animate={{ x: isMobileMenuOpen ? 0 : "100%" }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        <div className="p-6">
          <div className="flex justify-end mb-8">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl text-gray-600"
              data-testid="button-close-mobile-menu"
            >
              <X />
            </button>
          </div>
          <div className="space-y-6">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="block font-medium text-lg hover:text-emerald-500 transition-colors w-full text-left"
                data-testid={`mobile-nav-${link.name.toLowerCase().replace(" ", "-")}`}
              >
                {link.name}
              </button>
            ))}
            <div className="space-y-4 mt-6">
              <Link href="/signin">
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full text-gray-700 hover:text-emerald-500 px-6 py-3 rounded-xl border border-gray-200 font-medium transition-colors"
                  data-testid="button-sign-in-mobile"
                >
                  Sign In
                </button>
              </Link>
              
              <Link href="/signup">
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-3 rounded-xl font-montserrat font-semibold"
                  data-testid="button-sign-up-mobile"
                >
                  Get Started
                </button>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Navbar;