import { motion } from "framer-motion";
import { Video, TrendingUp, MessageSquare } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Video,
      title: "Daily Live + Recorded Classes",
      description: "Interactive live sessions with expert teachers, plus access to recorded classes anytime, anywhere.",
      delay: 0,
    },
    {
      icon: TrendingUp,
      title: "Weekly Tests + Progress Reports",
      description: "Regular assessments and detailed progress tracking to ensure continuous improvement.",
      delay: 0.2,
    },
    {
      icon: MessageSquare,
      title: "Doubt Clearing + Parent Updates",
      description: "24/7 doubt resolution support with regular updates to keep parents informed.",
      delay: 0.4,
    },
  ];

  return (
    <section id="features" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
        >
          <h2 className="font-montserrat font-bold text-4xl md:text-5xl mb-4 text-gradient">
            Why Choose StudyWise?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the future of education with our comprehensive learning platform
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="glass-card rounded-3xl p-8 hover-glow group relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 1.2, 
                delay: feature.delay * 0.3, 
                ease: [0.4, 0, 0.2, 1] 
              }}
              whileHover={{ 
                scale: 1.02,
                y: -3,
                transition: { duration: 0.15 }
              }}
              data-testid={`feature-card-${index}`}
            >
              {/* Card Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/20 via-transparent to-emerald-100/10 rounded-3xl"></div>
              
              {/* Floating Icon Background */}
              <motion.div
                className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-emerald-400/10 to-emerald-600/5 rounded-full blur-xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  delay: index * 0.8,
                  ease: "easeInOut",
                }}
              />

              <div className="relative z-10 text-center space-y-6">
                <motion.div
                  className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto shadow-xl"
                  whileHover={{
                    boxShadow: [
                      "0 0 30px rgba(34, 197, 94, 0.4)",
                      "0 0 50px rgba(34, 197, 94, 0.6)",
                      "0 0 30px rgba(34, 197, 94, 0.4)",
                    ],
                    rotateX: 10,
                    rotateY: 10,
                  }}
                  transition={{
                    boxShadow: {
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                    rotate: { type: "spring", stiffness: 300 }
                  }}
                >
                  <feature.icon className="text-white" size={36} />
                </motion.div>
                
                <div className="space-y-3">
                  <h3 className="font-montserrat font-bold text-2xl text-gray-800 leading-tight">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {feature.description}
                  </p>
                </div>

                {/* Decorative Elements */}
                <motion.div
                  className="absolute bottom-4 left-4 w-2 h-2 bg-emerald-400 rounded-full opacity-60"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.6, 1, 0.6],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                />
                <motion.div
                  className="absolute top-6 right-6 w-1 h-1 bg-emerald-300 rounded-full opacity-40"
                  animate={{
                    scale: [1, 2, 1],
                    opacity: [0.4, 0.8, 0.4],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;