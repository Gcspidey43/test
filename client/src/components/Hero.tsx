import { motion } from "framer-motion";
import { Link } from "wouter";
import studentImage from "../assets/banner.png";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <motion.h1
                className="font-montserrat font-bold text-5xl md:text-7xl leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
              >
                Smarter Coaching.
                <span className="text-gradient block">Brighter Results.</span>
              </motion.h1>
              <motion.p
                className="text-xl text-gray-600 font-medium"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
              >
                Pakistan's Most Affordable Smart Coaching for Class 9 & 10 — Just Rs. 2,999/month.
              </motion.p>
            </div>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.8, ease: [0.4, 0, 0.2, 1] }}
            >
              <Link href="/signup">
                <motion.button
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-8 py-4 rounded-xl font-montserrat font-bold text-lg hover-glow transition-all duration-300 shadow-lg"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(34, 197, 94, 0.3)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  data-testid="button-free-pass-hero"
                >
                  Start Free Trial
                </motion.button>
              </Link>
              
              <motion.button
                className="glass-white border border-emerald-500/30 text-emerald-600 px-8 py-4 rounded-xl font-montserrat font-bold text-lg hover:bg-emerald-50 transition-all duration-300"
                whileHover={{ 
                  scale: 1.02,
                  backgroundColor: "rgba(34, 197, 94, 0.1)"
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                data-testid="button-learn-more"
              >
                Learn More
              </motion.button>
            </motion.div>
          </div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
          >
            <img
              src={studentImage}
              alt="Student learning with technology"
              className="w-full h-auto rounded-3xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/20 to-transparent rounded-3xl"></div>
            <motion.div
              className="absolute -top-6 -right-6 w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center"
              animate={{
                boxShadow: [
                  "0 0 20px rgba(34, 197, 94, 0.3)",
                  "0 0 30px rgba(34, 197, 94, 0.6)",
                  "0 0 20px rgba(34, 197, 94, 0.3)",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;