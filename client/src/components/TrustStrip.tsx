import { motion } from "framer-motion";
import { Shield, Award, Lock } from "lucide-react";

const TrustStrip = () => {
  const trustItems = [
    {
      icon: Shield,
      title: "30-Day Money Back Guarantee",
      description: "Not satisfied? Get your full money back within 30 days.",
    },
    {
      icon: Award,
      title: "Matric Board-Aligned Syllabus",
      description: "Content perfectly aligned with Pakistani board curricula.",
    },
    {
      icon: Lock,
      title: "Secure Learning Portal",
      description: "Safe, private, and secure online learning environment.",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {trustItems.map((item, index) => (
            <motion.div
              key={index}
              className="space-y-3"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              data-testid={`trust-item-${index}`}
            >
              <motion.div
                className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto"
                whileHover={{
                  boxShadow: [
                    "0 0 20px rgba(34, 197, 94, 0.3)",
                    "0 0 30px rgba(34, 197, 94, 0.6)",
                    "0 0 20px rgba(34, 197, 94, 0.3)",
                  ],
                  scale: 1.1,
                }}
                transition={{
                  boxShadow: {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  scale: { type: "spring", stiffness: 300 },
                }}
              >
                <item.icon className="text-white text-2xl" size={32} />
              </motion.div>
              <h3 className="font-montserrat font-bold text-xl">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
