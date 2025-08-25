import { motion } from "framer-motion";
import { Phone, Mail, Facebook, Instagram, Youtube } from "lucide-react";
import logoImage from "@assets/20250821_061735_0000_1755739062040.png";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
  ];

  const supportLinks = [
    { name: "Help Center", href: "#" },
    { name: "Contact Us", href: "#contact" },
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", name: "Facebook" },
    { icon: Instagram, href: "#", name: "Instagram" },
    { icon: Youtube, href: "#", name: "YouTube" },
  ];

  const handleNavClick = (href: string) => {
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer id="contact" className="bg-charcoal-900 text-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-3">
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
            </div>
            <p className="text-gray-400">
              Empowering students across Pakistan with quality education and smart learning solutions.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-montserrat font-bold text-lg mb-4">Quick Links</h4>
            <div className="space-y-2">
              {quickLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className="block text-gray-400 hover:text-emerald-500 transition-colors text-left"
                  data-testid={`footer-link-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-montserrat font-bold text-lg mb-4">Support</h4>
            <div className="space-y-2">
              {supportLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-gray-400 hover:text-emerald-500 transition-colors"
                  data-testid={`footer-support-${link.name.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-montserrat font-bold text-lg mb-4">Get in Touch</h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/923275899477"
                className="flex items-center space-x-3 text-gray-400 hover:text-emerald-500 transition-colors"
                data-testid="contact-phone"
              >
                <Phone className="text-emerald-500" size={20} />
                <span>+92 327 589 9477</span>
              </a>
              <a
                href="mailto:gcspideysir@gmail.com"
                className="flex items-center space-x-3 text-gray-400 hover:text-emerald-500 transition-colors"
                data-testid="contact-email"
              >
                <Mail className="text-emerald-500" size={20} />
                <span>gcspideysir@gmail.com</span>
              </a>
              <div className="flex space-x-4 pt-2">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 border border-emerald-500 rounded-lg flex items-center justify-center text-emerald-500 hover:bg-emerald-500 hover:text-white transition-all"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    data-testid={`social-${social.name.toLowerCase()}`}
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-gray-800 mt-12 pt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-gray-400">
            © 2025 StudyWise — Every Child Deserves The Best.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
