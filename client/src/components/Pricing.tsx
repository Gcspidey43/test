import { motion } from "framer-motion";
import { Check } from "lucide-react";

const Pricing = () => {
  const features = [
    "Daily Live Classes",
    "Recorded Video Library", 
    "Weekly Assessment Tests",
    "Weekly Doubt Clearing",
    "Parent Progress Reports",
  ];

  return (
    <section id="pricing" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-montserrat font-bold text-4xl md:text-5xl mb-4 text-gradient">
            Affordable Excellence
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Quality education shouldn't break the bank
          </p>
        </motion.div>

        <motion.div
          className="glass-card rounded-3xl p-12 hover-glow transition-all duration-300 relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          whileHover={{ 
            scale: 1.02,
            rotateX: 2,
            rotateY: 2,
          }}
          data-testid="pricing-card"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-emerald-400/5 to-emerald-600/15 rounded-3xl"></div>
          
          {/* Animated Background Elements */}
          <motion.div
            className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-400/20 to-transparent rounded-full blur-2xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
            }}
          />
          
          <motion.div
            className="absolute bottom-0 left-0 w-28 h-28 bg-gradient-to-tr from-emerald-300/15 to-transparent rounded-full blur-xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              delay: 2,
            }}
          />

          <div className="relative z-10 space-y-8">
            <div className="space-y-2">
              <p className="text-gray-500 line-through text-lg">Market Value ~ Rs. 20,000 +</p>
              <div className="text-6xl font-montserrat font-bold text-gradient">
                Rs. 2,999
                <span className="text-2xl text-gray-600">/month</span>
              </div>
              <p className="text-xl text-gray-600 font-medium">All Subjects. One Platform. One Price.</p>
            </div>

            <div className="space-y-3 max-w-md mx-auto text-left">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                >
                  <Check className="text-emerald-500" size={20} />
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              className="bg-emerald-500 text-white px-12 py-4 rounded-xl font-montserrat font-bold text-lg hover-glow transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: [
                  "0 0 20px rgba(34, 197, 94, 0.3)",
                  "0 0 30px rgba(34, 197, 94, 0.6)",
                  "0 0 20px rgba(34, 197, 94, 0.3)",
                ],
              }}
              transition={{
                boxShadow: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                scale: { type: "spring", stiffness: 300 },
              }}
              data-testid="button-start-free-pricing"
            >
              Start Free Today
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;